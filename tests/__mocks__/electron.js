const ipcRenderer = {
  send: jest.fn(),
  on: jest.fn(),
  removeAllListeners: jest.fn(),
}

const ipcMain = {
  on: jest.fn(),
  handle: jest.fn(),
}

const clipboard = {
  writeText: jest.fn(),
  readText: jest.fn().mockReturnValue(''),
}

const shell = {
  openExternal: jest.fn(),
}

const app = {
  getVersion: jest.fn().mockReturnValue('1.7.1'),
  getName: jest.fn().mockReturnValue('Editaro'),
  getPath: jest.fn().mockReturnValue('/tmp'),
  on: jest.fn(),
}

const remote = {
  app,
}

module.exports = {
  ipcRenderer,
  ipcMain,
  clipboard,
  shell,
  app,
  remote,
}
