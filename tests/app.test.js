
const request = require('supertest');
const app = require('../app');

describe('Task Manager API', () => {

  test('GET /tasks should return all tasks', async () => {
    const response = await request(app).get('/tasks');

    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('GET /tasks/1 should return a single task', async () => {
    const response = await request(app).get('/tasks/1');

    expect(response.status).toBe(200);
    expect(response.body.title).toBe('Learn Node.js');
  });

  test('POST /tasks should create a new task', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({ title: 'Learn AWS' });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe('Learn AWS');
  });

  test('DELETE /tasks/2 should delete a task', async () => {
    const response = await request(app).delete('/tasks/2');

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Task deleted successfully');
  });

});