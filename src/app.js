
const express = require('express');
const path = require('path');
const Tarea = require('./models/Tarea');

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  const metricas = {
    solicitudes: 0,
    errores: 0,
    inicio: Date.now()
  };

  app.use((req, res, next) => {
    metricas.solicitudes++;
    const t0 = Date.now();

    res.on('finish', () => {
  const esError = res.statusCode >= 500;

  if (esError) {
    metricas.errores++;
  }

  if (process.env.NODE_ENV !== 'test') {
    const registro = {
      nivel: esError ? 'alerta' : 'info',
      metodo: req.method,
      ruta: req.path,
      estado: res.statusCode,
      ms: Date.now() - t0
    };

    if (esError) {
      console.warn('ALERTA: Se detectó un error en el servidor', JSON.stringify(registro));
    } else {
      console.log(JSON.stringify(registro));
    }
  }
});
    next();
  });

  app.get('/health', (req, res) => {
    res.json({ estado: 'ok' });
  });

  app.get('/metrics', async (req, res) => {
    try {
      const totalTareas = await Tarea.countDocuments();

      res.json({
        solicitudes: metricas.solicitudes,
        errores: metricas.errores,
        tareas: totalTareas,
        segundosActivo: Math.round((Date.now() - metricas.inicio) / 1000)
      });
    } catch (error) {
      res.status(500).json({ error: 'Error al consultar las métricas' });
    }
  });

  app.get('/api/tareas', async (req, res) => {
    try {
      const tareas = await Tarea.find().sort({ id: 1 });
      res.json(tareas);
    } catch (error) {
      res.status(500).json({ error: 'Error al consultar las tareas' });
    }
  });

  app.post('/api/tareas', async (req, res) => {
    try {
      const titulo = (req.body && typeof req.body.titulo === 'string')
        ? req.body.titulo.trim()
        : '';

      if (!titulo) {
        return res.status(400).json({ error: 'El título es obligatorio' });
      }

      if (titulo.length > 100) {
        return res.status(400).json({
          error: 'El título no puede superar los 100 caracteres'
        });
      }

      const ultimaTarea = await Tarea.findOne().sort({ id: -1 });
      const nuevoId = ultimaTarea ? ultimaTarea.id + 1 : 1;

      const tarea = await Tarea.create({
        id: nuevoId,
        titulo,
        completada: false
      });

      res.status(201).json(tarea);
    } catch (error) {
      res.status(500).json({ error: 'Error al crear la tarea' });
    }
  });

  app.patch('/api/tareas/:id', async (req, res) => {
    try {
      const tarea = await Tarea.findOne({ id: Number(req.params.id) });

      if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }

      tarea.completada = !tarea.completada;
      await tarea.save();

      res.json(tarea);
    } catch (error) {
      res.status(500).json({ error: 'Error al actualizar la tarea' });
    }
  });

  app.delete('/api/tareas/:id', async (req, res) => {
    try {
      const tarea = await Tarea.findOneAndDelete({
        id: Number(req.params.id)
      });

      if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }

      res.json(tarea);
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar la tarea' });
    }
  });

  return app;
}

module.exports = { createApp };
