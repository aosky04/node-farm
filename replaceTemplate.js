module.exports = (temp, product) => {
  const html = temp
    .replaceAll(/{%ID%}/g, String(product.id))
    .replaceAll(/{%PRODUCTNAME%}/g, product.productName)
    .replaceAll(/{%IMAGE%}/g, product.image)
    .replaceAll(/{%FROM%}/g, product.from)
    .replaceAll(/{%NUTRIENTS%}/g, product.nutrients)
    .replaceAll(/{%QUANTITY%}/g, product.quantity)
    .replaceAll(/{%PRICE%}/g, product.price)
    .replaceAll(/{%DESCRIPTION%}/g, product.description)
    .replaceAll(/{%SLUG%}/g, product.slug)
    .replaceAll(/{%NOT_ORGANIC%}/g, product.organic ? '' : 'not-organic')

  return html
}
