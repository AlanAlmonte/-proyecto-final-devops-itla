
require('dotenv').config();

process.env.NODE_ENV = 'test';

const request = require('supertest');
const mongoose = require('mongoose');
const { createApp } = require('../src/app');
const Tarea = require('../src/models/Tarea');

jest.setTimeout(30000);

describe('API de tareas', () => {
  let app;

  beforeAll(async () => {
    if (!process.env.MONGODB_TEST_URI) {
      throw new Error('Falta configurar MONGODB_TEST_URI');
    }

    await mongoose.connect(process.env.MONGODB_TEST_URI);

    if (mongoose.connection.name !== 'devops_itla_test') {
      throw new Error('La conexión no apunta a la base de datos de pruebas');
    }
  });

  beforeEach(async () => {
    await Tarea.deleteMany({});
    app = createApp();
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });

  test('GET /health responde ok', async () => {
    const r = await request(app).get('/health');
    expect(r.status).toBe(200);
    expect(r.body.estado).toBe('ok');
  });

  test('POST /api/tareas crea una tarea', async () => {
    const r = await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Configurar pipeline' });

    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({
      id: 1,
      titulo: 'Configurar pipeline',
      completada: false
    });
  });

  test('POST sin título devuelve 400', async () => {
    const r = await request(app)
      .post('/api/tareas')
      .send({});

    expect(r.status).toBe(400);
  });

  test('PATCH alterna el estado de una tarea', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Escribir pruebas' });

    const r = await request(app).patch('/api/tareas/1');

    expect(r.status).toBe(200);
    expect(r.body.completada).toBe(true);
  });

  test('PATCH de una tarea inexistente devuelve 404', async () => {
    const r = await request(app).patch('/api/tareas/99');
    expect(r.status).toBe(404);
  });

  test('GET /metrics cuenta solicitudes y tareas', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Medir' });

    const r = await request(app).get('/metrics');

    expect(r.body.tareas).toBe(1);
    expect(r.body.solicitudes).toBeGreaterThanOrEqual(2);
  });

  test('DELETE elimina una tarea', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Tarea para eliminar' });

    const r = await request(app).delete('/api/tareas/1');

    expect(r.status).toBe(200);
    expect(r.body.titulo).toBe('Tarea para eliminar');

    const lista = await request(app).get('/api/tareas');
    expect(lista.body).toHaveLength(0);
  });

  test('DELETE de una tarea inexistente devuelve 404', async () => {
    const r = await request(app).delete('/api/tareas/99');
    expect(r.status).toBe(404);
  });

  test('POST con título de más de 100 caracteres devuelve 400', async () => {
    const tituloLargo = 'A'.repeat(101);

    const r = await request(app)
      .post('/api/tareas')
      .send({ titulo: tituloLargo });

    expect(r.status).toBe(400);
    expect(r.body.error).toBe(
      'El título no puede superar los 100 caracteres'
    );
  });
});
