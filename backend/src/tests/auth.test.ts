import request from 'supertest';
import app from '../app';
import { sequelize } from '../models';

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth API', () => {
  const credentials = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'secret123',
  };

  it('registers a new user and returns a JWT', async () => {
    const res = await request(app).post('/api/auth/register').send(credentials);
    expect(res.status).toBe(201);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe(credentials.email);
    expect(res.body.data.user).not.toHaveProperty('password_hash');
  });

  it('rejects duplicate registration', async () => {
    const res = await request(app).post('/api/auth/register').send(credentials);
    expect(res.status).toBe(409);
  });

  it('logs in with valid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: credentials.email,
      password: credentials.password,
    });
    expect(res.status).toBe(200);
    expect(res.body.data.token).toBeDefined();
  });

  it('rejects login with wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: credentials.email,
      password: 'wrong-pass',
    });
    expect(res.status).toBe(401);
  });

  it('rejects registration with short password', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'X',
      email: 'short@example.com',
      password: '123',
    });
    expect(res.status).toBe(400);
  });
});
