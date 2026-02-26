const fs = require('node:fs')
const slugify = require('slugify')

const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, 'utf-8')
const dataObj = JSON.parse(data)

dataObj.forEach((product) => {
  product.slug = slugify(product.productName, { lower: true })
})

fs.writeFileSync(`${__dirname}/dev-data/data.json`, JSON.stringify(dataObj, null, 2))
