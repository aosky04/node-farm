const fs = require('node:fs')

// Blocking code, synchronous way
/*
const textIn = fs.readFileSync(`${__dirname}/txt/input.txt`, 'utf-8')

const textOut = `This is what we know about the avocado: ${textIn}.\nCreated on ${Date.now()}`

fs.writeFileSync(`${__dirname}/txt/output.txt`, textOut)

console.log('File written!')
*/

// Non-blocking code, asynchronous way
fs.readFile(`${__dirname}/txt/start.txt`, 'utf-8', (err, data1) => {
  if (err) return console.log('Error: Something went wrong!')

  fs.readFile(`${__dirname}/txt/${data1}.txt`, 'utf-8', (err, data2) => {
    console.log(data2)

    fs.readFile(`${__dirname}/txt/append.txt`, 'utf-8', (err, data3) => {
      console.log(data3)

      fs.writeFile(`${__dirname}/txt/final.txt`, `${data2} ${data3}`, (err) => {
        console.log('Your file has been written 😀')
      })
    })
  })
})

console.log('Reading file...')
