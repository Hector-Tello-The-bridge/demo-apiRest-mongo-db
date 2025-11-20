const mongoose = require('mongoose');


const connection = async () => {

    try {

        const response = await mongoose.connect(process.env.DB_URI)


        return response

    } catch (error) {

        console.log(error)
        throw {
            ok: false,
            msg: 'Error al conectar con la base de datos'
        }
    }


}


module.exports = { connection }