/**
 * Integration tests for store persistence
 * Tests that Vue mixin integrates correctly with localStorage
 */
import Vue from 'vue'
import storeModule from '../../src/store'

const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { store = {} },
  }
})()
Object.defineProperty(global, 'localStorage', { value: localStorageMock, writable: true })

describe('store persistence integration', () => {
  beforeEach(() => {
    localStorage.clear()
    // Reset store state to defaults
    storeModule.persistedStore.state.fontSize = 13
    storeModule.persistedStore.state.theme = 'dark-grad'
    storeModule.persistedStore.state.language = 'markdown'
    storeModule.persistedStore.state.text = ''
    storeModule.persistedStore.state.editorMode = 'normal'
    storeModule.persistedStore.state.fontFamily = ''
    storeModule.persistedStore.state.tabSize = 4
    storeModule.persistedStore.state.quickSuggestions = true
  })

  it('persists state changes to localStorage via watch', done => {
    Vue.mixin({
      data() {
        return {
          persisted: storeModule.persistedStore.state,
        }
      },
    })

    const vm = new Vue({
      data() {
        return {
          persisted: storeModule.persistedStore.state,
        }
      },
    })

    const unwatch = storeModule.persistedStore.watch(vm, 'persisted')

    // Change a value
    vm.$data.persisted.fontSize = 20

    vm.$nextTick(() => {
      const saved = localStorage.getItem('state')
      expect(saved).not.toBeNull()
      const parsed = JSON.parse(saved!)
      expect(parsed.fontSize).toBe(20)
      unwatch()
      vm.$destroy()
      done()
    })
  })

  it('round-trips state through localStorage', () => {
    const testState = {
      editorMode: 'vim',
      fontSize: 18,
      fontFamily: 'Menlo',
      tabSize: 2,
      language: 'javascript',
      text: 'test content',
      theme: 'light',
      quickSuggestions: false,
    }
    localStorage.setItem('state', JSON.stringify(testState))
    storeModule.persistedStore.load()

    expect(storeModule.persistedStore.state.editorMode).toBe('vim')
    expect(storeModule.persistedStore.state.fontSize).toBe(18)
    expect(storeModule.persistedStore.state.fontFamily).toBe('Menlo')
    expect(storeModule.persistedStore.state.tabSize).toBe(2)
    expect(storeModule.persistedStore.state.language).toBe('javascript')
    expect(storeModule.persistedStore.state.text).toBe('test content')
    expect(storeModule.persistedStore.state.theme).toBe('light')
    expect(storeModule.persistedStore.state.quickSuggestions).toBe(false)
  })
})
