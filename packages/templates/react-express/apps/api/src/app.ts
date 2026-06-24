import express from 'express';
import { z } from 'zod';

export const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

const itemSchema = z.object({
  name: z.string().min(1),
  amount: z.number().positive(),
});

const items: { id: string; name: string; amount: number }[] = [];

app.get('/api/items', (_req, res) => res.json(items));

app.post('/api/items', (req, res) => {
  const body = itemSchema.parse(req.body);
  const item = { id: crypto.randomUUID(), ...body };
  items.push(item);
  res.status(201).json(item);
});
