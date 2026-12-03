
const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    titulo: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    completada: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Tarea', tareaSchema);
