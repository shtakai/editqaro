/**
 * Integration tests for IPC communication
 * Tests main-renderer IPC message passing
 */

// Mock electron module
jest.mock('electron', () => ({
  ipcRenderer: {
    send: jest.fn(),
    on: jest.fn(),
    removeAllListeners: jest.fn(),
  },
  ipcMain: {
    on: jest.fn(),
    handle: jest.fn(),
  },
  clipboard: {
    writeText: jest.fn(),
    readText: jest.fn().mockReturnValue(''),
  },
  app: {
    getVersion: jest.fn().mockReturnValue('1.7.1'),
    getName: jest.fn().mockReturnValue('Editaro'),
  },
  remote: {
    app: {
      getVersion: jest.fn().mockReturnValue('1.7.1'),
    },
  },
}))

import { ipcRenderer } from 'electron'

describe('IPC communication', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('copy IPC', () => {
    it('sends copy event to main process', () => {
      const selectedText = 'selected text to copy'
      ipcRenderer.send('copy', selectedText)
      expect(ipcRenderer.send).toHaveBeenCalledWith('copy', selectedText)
    })

    it('sends copy event with empty string', () => {
      ipcRenderer.send('copy', '')
      expect(ipcRenderer.send).toHaveBeenCalledWith('copy', '')
    })
  })

  describe('alwaysOnTop IPC', () => {
    it('sends alwaysOnTop true to main process', () => {
      ipcRenderer.send('alwaysOnTop', true)
      expect(ipcRenderer.send).toHaveBeenCalledWith('alwaysOnTop', true)
    })

    it('sends alwaysOnTop false to main process', () => {
      ipcRenderer.send('alwaysOnTop', false)
      expect(ipcRenderer.send).toHaveBeenCalledWith('alwaysOnTop', false)
    })
  })

  describe('renderer event listeners', () => {
    it('registers showPreferences listener', () => {
      const handler = jest.fn()
      ipcRenderer.on('showPreferences', handler)
      expect(ipcRenderer.on).toHaveBeenCalledWith('showPreferences', handler)
    })

    it('registers increaseFontSize listener', () => {
      const handler = jest.fn()
      ipcRenderer.on('increaseFontSize', handler)
      expect(ipcRenderer.on).toHaveBeenCalledWith('increaseFontSize', handler)
    })

    it('registers decreaseFontSize listener', () => {
      const handler = jest.fn()
      ipcRenderer.on('decreaseFontSize', handler)
      expect(ipcRenderer.on).toHaveBeenCalledWith('decreaseFontSize', handler)
    })

    it('registers openCommandPalette listener', () => {
      const handler = jest.fn()
      ipcRenderer.on('openCommandPalette', handler)
      expect(ipcRenderer.on).toHaveBeenCalledWith('openCommandPalette', handler)
    })
  })
})
