/**
 * Unit tests for fontFamilies.ts
 * Tests that static font list is properly structured for Apple Silicon compatibility
 */
import fontFamilies from '../../src/lib/fontFamilies'

describe('fontFamilies', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(fontFamilies)).toBe(true)
    expect(fontFamilies.length).toBeGreaterThan(0)
  })

  it('each font has required properties', () => {
    fontFamilies.forEach(font => {
      expect(font).toHaveProperty('postscriptName')
      expect(font).toHaveProperty('monospace')
      expect(font).toHaveProperty('path')
      expect(typeof font.postscriptName).toBe('string')
      expect(typeof font.monospace).toBe('boolean')
      expect(typeof font.path).toBe('string')
    })
  })

  it('includes monospace fonts', () => {
    const monoFonts = fontFamilies.filter(f => f.monospace)
    expect(monoFonts.length).toBeGreaterThan(0)
  })

  it('includes non-monospace fonts', () => {
    const nonMonoFonts = fontFamilies.filter(f => !f.monospace)
    expect(nonMonoFonts.length).toBeGreaterThan(0)
  })

  it('includes Menlo (common Mac monospace font)', () => {
    const menlo = fontFamilies.find(f => f.postscriptName === 'Menlo')
    expect(menlo).toBeDefined()
    expect(menlo?.monospace).toBe(true)
  })

  it('includes SF Mono (Apple Silicon native font)', () => {
    const sfMono = fontFamilies.find(f => f.postscriptName === 'SF Mono')
    expect(sfMono).toBeDefined()
    expect(sfMono?.monospace).toBe(true)
  })

  it('includes Japanese fonts for i18n support', () => {
    const hiragino = fontFamilies.find(f => f.postscriptName === 'Hiragino Sans')
    expect(hiragino).toBeDefined()
  })

  it('has no duplicate postscript names', () => {
    const names = fontFamilies.map(f => f.postscriptName)
    const uniqueNames = new Set(names)
    expect(uniqueNames.size).toBe(names.length)
  })
})
