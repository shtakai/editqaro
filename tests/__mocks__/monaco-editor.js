const mockEditor = {
  getValue: jest.fn().mockReturnValue(''),
  setValue: jest.fn(),
  getModel: jest.fn().mockReturnValue(null),
  setModel: jest.fn(),
  focus: jest.fn(),
  updateOptions: jest.fn(),
  getSelection: jest.fn().mockReturnValue(null),
  trigger: jest.fn(),
  dispose: jest.fn(),
  layout: jest.fn(),
}

const mockModel = {
  getValue: jest.fn().mockReturnValue(''),
  setValue: jest.fn(),
  getLineCount: jest.fn().mockReturnValue(1),
  getValueInRange: jest.fn().mockReturnValue(''),
  onDidChangeContent: jest.fn().mockReturnValue({ dispose: jest.fn() }),
  updateOptions: jest.fn(),
}

module.exports = {
  editor: {
    create: jest.fn().mockReturnValue(mockEditor),
    createModel: jest.fn().mockReturnValue(mockModel),
    setTheme: jest.fn(),
    setModelLanguage: jest.fn(),
    defineTheme: jest.fn(),
  },
}
