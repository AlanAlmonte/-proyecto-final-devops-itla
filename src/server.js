
require('dotenv').config();

const mongoose = require('mongoose');
const { createApp } = require('./app');

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Conectado a MongoDB Atlas');

        const app = createApp();

        app.listen(PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error al conectar con MongoDB:', error.message);
        process.exit(1);
    }
};

iniciarServidor();
