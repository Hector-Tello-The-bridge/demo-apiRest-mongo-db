const Cliente = require('../models/cliente.model')


//GET ALL CLIENTS
const getAllClientes = async (req, res) => {

    try {

        const clientes = await Cliente.find()

        return res.status(200).json({

            ok: true,
            clientes
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error, Contacte con el administrador',

        })

    }

}


const createClient = async (req, res) => {



    // const newCliente = {
    //     nombre: 'Pepe',
    //     email: 'pepe@pepe.es',
    // }


    const newCliente = req.body
    console.log({ newCliente })

    const cliente = new Cliente(newCliente)
    try {
        const clienteGuardado = await cliente.save()
        console.log(clienteGuardado)

        return res.status(201).json({
            ok: true,
            msg: 'Cliente creado satisfaciriamente',
            clienteGuardado
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            ok: false,
            msg: 'Error, Contacte con el administrador',

        })

    }

}


module.exports = {
    getAllClientes,
    createClient
}