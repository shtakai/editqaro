module.exports = {
  css: {
    loaderOptions: {
      sass: {
        sassOptions: {
          // Silence deprecation warnings from third-party libraries (e.g. pretty-checkbox)
          // that use legacy Sass APIs we cannot modify
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'legacy-js-api'],
        },
      },
    },
  },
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
