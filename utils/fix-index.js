const path = require('path')
const replace = require('replace-in-file')

replace.sync({
  files: path.normalize(path.join(__dirname, '../dist/index.html')),
  from: /&lt;linkhref/g,
  to: '<link href'
})
