const express = require('express')
const productsRouter = require('./routes/products.js')

const app = express()

app.use(express.json)

app.use((req, res, next) => {
  const startedAt = new Date()
  res.on('finish', () => {
    console.log(`${startedAt.toISOString()} | ${res.method} ${req.originalURL}`)
  })

    // TODO: напечатайте в консоль startedAt, req.method и req.originalUrl когда запрос закончится

  next()
})

app.get('/api', (req, res) => {
  res.json({"message": "Server is healthy"}).status(200)
})

app.use('/api/products', productsRouter)

app.use((req, res) => {
    res.status(404).json({error: 'Not'})
})

module.exports = app