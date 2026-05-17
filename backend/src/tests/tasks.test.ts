import request from 'supertest';
import app from '../app';
import { sequelize } from '../models';

let aliceToken: string;
let bobToken: string;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  const alice = await request(app).post('/api/auth/register').send({
    name: 'Alice', email: 'alice@example.com', password: 'secret123',
  });
  aliceToken = alice.body.data.token;

  const bob = await request(app).post('/api/auth/register').send({
    name: 'Bob', email: 'bob@example.com', password: 'secret123',
  });
  bobToken = bob.body.data.token;
});

afterAll(async () => {
  await sequelize.close();
});

const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

describe('Tasks API', () => {
  let aliceTaskId: number;

  it('rejects unauthenticated requests', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(401);
  });

  it('creates a task for the authenticated user', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set(auth(aliceToken))
      .send({ title: 'Buy milk', description: 'Whole, 2 litres' });
    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe('Buy milk');
    aliceTaskId = res.body.data.id;
  });

  it('rejects task creation without a title', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set(auth(aliceToken))
      .send({ description: 'No title here' });
    expect(res.status).toBe(400);
  });

  it("lists only the caller's tasks", async () => {
    await request(app).post('/api/tasks').set(auth(bobToken)).send({ title: 'Bob task' });

    const aliceRes = await request(app).get('/api/tasks').set(auth(aliceToken));
    const titles = aliceRes.body.data.map((t: { title: string }) => t.title);
    expect(titles).toContain('Buy milk');
    expect(titles).not.toContain('Bob task');
  });

  it('updates the task', async () => {
    const res = await request(app)
      .put(`/api/tasks/${aliceTaskId}`)
      .set(auth(aliceToken))
      .send({ title: 'Buy oat milk' });
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('Buy oat milk');
  });

  it("forbids another user from updating Alice's task", async () => {
    const res = await request(app)
      .put(`/api/tasks/${aliceTaskId}`)
      .set(auth(bobToken))
      .send({ title: 'Hacked' });
    expect(res.status).toBe(403);
  });

  it('deletes the task', async () => {
    const res = await request(app)
      .delete(`/api/tasks/${aliceTaskId}`)
      .set(auth(aliceToken));
    expect(res.status).toBe(200);

    const after = await request(app).get('/api/tasks').set(auth(aliceToken));
    const ids = after.body.data.map((t: { id: number }) => t.id);
    expect(ids).not.toContain(aliceTaskId);
  });
});
