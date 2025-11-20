const express = require('express')
const router = express.Router()

const { getAllClientes, createClient } = require('../controllers/clientes.controllers')


//GET ALL CLIENTS

router.get('/clientes/', getAllClientes)

//GET A CLIENT BY ID
router.get('/clientes/:id', (req, res) => {
    res.send(`MUESTRA UN CLIENTE`)

})



//CREATE A CLIENT
router.post('/clientes/crear', createClient)

//UPDATE A CLIENT BY ID
//DELETE A CLIENT BY ID




module.exports = router