const http = require('node:http')
const fs = require('node:fs')
const replaceTemplate = require('./replaceTemplate')

const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, 'utf-8')
const dataObj = JSON.parse(data)

const overviewTemp = fs.readFileSync(`${__dirname}/templates/template-overview.html`, 'utf-8')
const productTemp = fs.readFileSync(`${__dirname}/templates/template-product.html`, 'utf-8')
const cardTemp = fs.readFileSync(`${__dirname}/templates/template-card.html`, 'utf-8')

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, `http://localhost:8080`)

  if (pathname == '/' || pathname == '/overview') {
    const htmlCards = dataObj.map((product) => replaceTemplate(cardTemp, product)).join('')
    const htmlOverview = overviewTemp.replaceAll(/{%PRODUCT_CARDS%}/g, htmlCards)

    res.writeHead(200, {
      'content-type': 'text/html',
    })

    res.end(htmlOverview)
  } else if (pathname.startsWith('/product/')) {
    const slug = pathname.replace('/product/', '')
    const productObj = dataObj.find((product) => product.slug === slug)

    if (!productObj) {
      res.writeHead(404, {
        'content-type': 'text/html',
      })

      return res.end('<h1>Page not found!</h1>')
    }

    const htmlProduct = replaceTemplate(productTemp, productObj)

    res.writeHead(200, {
      'content-type': 'text/html',
    })

    res.end(htmlProduct)
  } else if (pathname == '/api') {
    res.writeHead(200, {
      'content-type': 'application/json',
    })

    res.end(data)
  } else {
    res.writeHead(404, {
      'content-type': 'text/html',
      'my-own-header': 'test',
    })

    res.end('<h1>Page not found!</h1>')
  }
})

server.listen(8080, '127.0.0.1', () => {
  console.log('Server start listening locally on port 8080')
})
