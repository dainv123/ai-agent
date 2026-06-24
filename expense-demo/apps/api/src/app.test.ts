import { describe, it, expect, beforeEach } from 'vitest';
import { app } from '../src/app.js';

describe('API expenses', () => {
  beforeEach(async () => {
    await app.request('/api/expenses', { method: 'GET' });
    const list = await (await app.request('/api/expenses')).json();
    for (const item of list as { id: string }[]) {
      await app.request(`/api/expenses/${item.id}`, { method: 'DELETE' });
    }
  });

  it('GET /health returns ok', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it('POST and GET expenses', async () => {
    const post = await app.request('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Cafe', amount: 50 }),
    });
    expect(post.status).toBe(201);

    const list = await (await app.request('/api/expenses')).json();
    expect(list).toHaveLength(1);
    expect(list[0].name).toBe('Cafe');
  });

  it('DELETE expense', async () => {
    const post = await app.request('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'X', amount: 10 }),
    });
    const { id } = await post.json();
    const del = await app.request(`/api/expenses/${id}`, { method: 'DELETE' });
    expect(del.status).toBe(200);
    const list = await (await app.request('/api/expenses')).json();
    expect(list).toHaveLength(0);
  });

  it('GET summary returns total', async () => {
    await app.request('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', amount: 100 }),
    });
    const res = await app.request('/api/expenses/summary');
    const body = await res.json();
    expect(body.total).toBe(100);
  });
});
