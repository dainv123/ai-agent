import { Hono } from 'hono';
import { z } from 'zod';

export const app = new Hono();

app.get('/health', (c) => c.json({ ok: true }));

const itemSchema = z.object({
  name: z.string().min(1),
  amount: z.number().positive(),
});

const items: { id: string; name: string; amount: number }[] = [];

app.get('/api/items', (c) => c.json(items));

app.post('/api/items', async (c) => {
  const body = itemSchema.parse(await c.req.json());
  const item = { id: crypto.randomUUID(), ...body };
  items.push(item);
  return c.json(item, 201);
});
