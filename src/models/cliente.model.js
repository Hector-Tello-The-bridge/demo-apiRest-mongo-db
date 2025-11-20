const { Schema, model } = require("mongoose");

const ClienteSchema = new Schema({
    nombre: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    fecha: {
        type: Date,
        default: Date.now
    }


})


module.exports = model("Cliente", ClienteSchema);