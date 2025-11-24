const express = require('express')
require('dotenv').config()

const { connection } = require('./configs/dbConnect')

const app = express()
const port = process.env.PORT


//BBDD
connection()
    .then((resp) => console.log('Conectado a la base de datos de mongo'))
    .catch((error) => console.log(error))


//TEMPLATES
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')


//MIDDLEWARE
app.use(express.static(__dirname + '/public'))
// parse application/x-www-form-urlencoded
app.use(express.urlencoded())

// parse application/json
app.use(express.json())


//RUTAS
// app.use('/api/v1/servicios', require('./routes/servicios.routes'))
app.use('/api/v1/clientes/', require('./routes/clientes.routes'))


//LISTENER
app.listen(port, () => {
    console.log(`Server on port ${port}`)
})