/**
 * Unit tests for store.ts
 * Tests persistedStore state management and localStorage persistence
 */

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { store = {} },
  }
})()
Object.defineProperty(global, 'localStorage', { value: localStorageMock })

import storeModule from '../../src/store'

describe('store', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('persistedStore', () => {
    it('has correct default state', () => {
      const { persistedStore } = storeModule
      expect(persistedStore.state.editorMode).toBe('normal')
      expect(persistedStore.state.fontSize).toBe(13)
      expect(persistedStore.state.fontFamily).toBe('')
      expect(persistedStore.state.tabSize).toBe(4)
      expect(persistedStore.state.language).toBe('markdown')
      expect(persistedStore.state.text).toBe('')
      expect(persistedStore.state.theme).toBe('dark-grad')
      expect(persistedStore.state.quickSuggestions).toBe(true)
    })

    it('load() does nothing when no localStorage data', () => {
      const { persistedStore } = storeModule
      const originalState = { ...persistedStore.state }
      persistedStore.load()
      expect(persistedStore.state).toEqual(originalState)
    })

    it('load() restores state from localStorage', () => {
      localStorage.setItem('state', JSON.stringify({
        fontSize: 16,
        theme: 'light',
        language: 'javascript',
        text: 'saved text',
      }))
      const { persistedStore } = storeModule
      // Reset to defaults first
      persistedStore.state.fontSize = 13
      persistedStore.state.theme = 'dark-grad'
      persistedStore.load()
      expect(persistedStore.state.fontSize).toBe(16)
      expect(persistedStore.state.theme).toBe('light')
      expect(persistedStore.state.language).toBe('javascript')
      expect(persistedStore.state.text).toBe('saved text')
    })

    it('load() handles invalid JSON gracefully', () => {
      localStorage.setItem('state', 'invalid json {{{')
      const { persistedStore } = storeModule
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
      expect(() => persistedStore.load()).not.toThrow()
      consoleSpy.mockRestore()
    })
  })

  describe('memoryStore', () => {
    it('has showPreferences: false by default', () => {
      const { memoryStore } = storeModule
      expect(memoryStore.state.showPreferences).toBe(false)
    })
  })
})
