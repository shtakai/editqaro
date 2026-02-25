/**
 * Unit tests for languages.ts
 * Tests that language list is properly structured for Monaco Editor
 */
import languages from '../../src/lib/languages'

describe('languages', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(languages)).toBe(true)
    expect(languages.length).toBeGreaterThan(0)
  })

  it('each language has text and value properties', () => {
    languages.forEach(lang => {
      expect(lang).toHaveProperty('text')
      expect(lang).toHaveProperty('value')
      expect(typeof lang.text).toBe('string')
      expect(typeof lang.value).toBe('string')
      expect(lang.text.length).toBeGreaterThan(0)
      expect(lang.value.length).toBeGreaterThan(0)
    })
  })

  it('includes markdown as a language option', () => {
    const markdown = languages.find(l => l.value === 'markdown')
    expect(markdown).toBeDefined()
    expect(markdown?.text).toBe('Markdown')
  })

  it('includes plain text as a language option', () => {
    const plainText = languages.find(l => l.value === 'text')
    expect(plainText).toBeDefined()
  })

  it('has no duplicate language values', () => {
    const values = languages.map(l => l.value)
    const uniqueValues = new Set(values)
    expect(uniqueValues.size).toBe(values.length)
  })
})
