const connectToDatabase = require('./db');
const express = require('express')

connectToDatabase();

const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello Anish!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
