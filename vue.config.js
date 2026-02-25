module.exports = {
  pluginOptions: {
    electronBuilder: {
      nodeIntegration: true,
      builderOptions: {
        // Additional electron-builder options
      }
    }
  },
  // Disable type checking during build
  chainWebpack: config => {
    // Disable fork-ts-checker
    config.plugins.delete('fork-ts-checker')

    // Configure ts-loader to use transpileOnly mode
    config.module
      .rule('ts')
      .use('ts-loader')
      .tap(options => ({
        ...options,
        transpileOnly: true
      }))
  }
}
