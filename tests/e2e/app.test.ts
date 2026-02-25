/**
 * E2E tests for Editaro application
 * Tests the full application on Apple Silicon using Playwright + _electron API
 */
import { test, expect } from '@playwright/test'
import { _electron as electron } from 'playwright'
import * as path from 'path'
import * as fs from 'fs'
import * as os from 'os'

const APP_PATH = path.join(__dirname, '../../dist_electron/mac-universal/Editaro.app/Contents/MacOS/Editaro')

// Check app binary exists before running e2e tests
const appExists = fs.existsSync(APP_PATH)

test.describe('Editaro E2E Tests', () => {
  test.skip(!appExists, 'Built app not found. Run npm run build:electron first.')

  let electronApp: Awaited<ReturnType<typeof electron.launch>>

  test.beforeEach(async () => {
    // Use a fresh temp directory each test to avoid localStorage state leaking between runs
    const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'editaro-test-'))
    electronApp = await electron.launch({
      executablePath: APP_PATH,
      args: [`--user-data-dir=${userDataDir}`],
      env: {
        ...process.env,
        NODE_ENV: 'production',
      },
    })
  })

  test.afterEach(async () => {
    if (electronApp) {
      await electronApp.close()
    }
  })

  test('app launches and shows main window', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')

    // Window should be visible
    expect(window).toBeTruthy()
    const title = await window.title()
    // Electron apps often have empty title when using custom title bar
    expect(title).toBeDefined()
  })

  test('Monaco editor renders in the window', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    // Editor element should exist
    const editor = window.locator('#editor')
    await expect(editor).toBeVisible()

    // Monaco editor creates specific DOM elements (role="code" targets the main editor, not widgets)
    const monacoContainer = window.locator('.monaco-editor[role="code"]')
    await expect(monacoContainer).toBeVisible()
  })

  test('status bar shows character count', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    // Status bar should be visible
    const navBar = window.locator('.nav-bar')
    await expect(navBar).toBeVisible()

    // Character count should be shown
    const charCount = window.locator('text=/Characters:/i')
    await expect(charCount).toBeVisible()
  })

  test('status bar shows line count', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    const lineCount = window.locator('text=/Lines:/i')
    await expect(lineCount).toBeVisible()
  })

  test('status bar shows language selector', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    // Language select should be in the nav bar
    const langSelect = window.locator('.nav-bar select')
    await expect(langSelect).toBeVisible()
  })

  test('app has draggable title bar', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    const titleBar = window.locator('.draggable-title-bar')
    await expect(titleBar).toBeVisible()
  })

  test('Monaco editor accepts text input and updates character count', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    // Click the editor to focus it
    const editor = window.locator('.monaco-editor[role="code"]')
    await editor.click()

    // Type text into the editor
    await window.keyboard.type('Hello Apple Silicon')

    // Wait for Vue reactivity to update the status bar
    await window.waitForTimeout(500)

    // Character count should reflect the typed text (19 chars)
    const charCount = window.locator('text=/Characters: 19/i')
    await expect(charCount).toBeVisible()
  })

  test('Preferences dialog opens and shows app version (tests enableRemoteModule fix)', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    // Trigger showPreferences IPC event in renderer process
    // This tests that remote.app.getVersion() works (enableRemoteModule: true fix)
    await window.evaluate(() => {
      const { ipcRenderer } = require('electron')
      ipcRenderer.emit('showPreferences')
    })

    await window.waitForTimeout(500)

    // Preferences panel should be visible
    const preferences = window.locator('#preferences')
    await expect(preferences).toBeVisible()

    // App version should be displayed (verifies remote.app.getVersion() works)
    const versionText = window.locator('text=/エディ太郎:/i')
    await expect(versionText).toBeVisible()
  })

  test('language selector changes editor language', async () => {
    const window = await electronApp.firstWindow()
    await window.waitForLoadState('domcontentloaded')
    await window.waitForTimeout(2000)

    // Select JavaScript from the language dropdown
    const langSelect = window.locator('.nav-bar select')
    await langSelect.selectOption('javascript')

    await window.waitForTimeout(500)

    // The select should now show JavaScript
    const selectedValue = await langSelect.inputValue()
    expect(selectedValue).toBe('javascript')
  })
})
