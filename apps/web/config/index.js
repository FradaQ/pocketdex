module.exports = {
  projectName: 'PocketDex',
  designWidth: 750,
  deviceRatio: { 750: 1 },
  sourceRoot: 'src',
  outputRoot: 'dist',
  framework: 'react',
  compiler: { type: 'webpack5', prebundle: { enable: false } },
  copy: {
    patterns: [
      { from: 'src/assets/species', to: 'dist/static/species' },
      { from: '../../docs/design/fonts', to: 'dist/static/fonts' },
      { from: '../../docs/design/pixelarticons-LICENSE.txt', to: 'dist/static/pixelarticons-LICENSE.txt' },
    ],
    options: {},
  },
  h5: {
    publicPath: './',
    staticDirectory: 'static',
    postcss: { pxtransform: { enable: false } },
  },
};
