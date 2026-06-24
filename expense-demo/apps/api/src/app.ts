import { randomUUID } from 'node:crypto';
import { Hono } from 'hono';
import { z } from 'zod';

export type Expense = { id: string; name: string; amount: number; createdAt: string };

export const app = new Hono();

app.get('/health', (c) => c.json({ ok: true }));

const expenseSchema = z.object({
  name: z.string().min(1),
  amount: z.number().positive(),
});

const expenses: Expense[] = [];

app.get('/api/expenses', (c) => c.json(expenses));

app.get('/api/expenses/summary', (c) => {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  const total = expenses
    .filter((e) => {
      const d = new Date(e.createdAt);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .reduce((sum, e) => sum + e.amount, 0);
  return c.json({ total, month: month + 1, year });
});

app.post('/api/expenses', async (c) => {
  const body = expenseSchema.parse(await c.req.json());
  const expense: Expense = {
    id: randomUUID(),
    ...body,
    createdAt: new Date().toISOString(),
  };
  expenses.push(expense);
  return c.json(expense, 201);
});

app.delete('/api/expenses/:id', (c) => {
  const id = c.req.param('id');
  const idx = expenses.findIndex((e) => e.id === id);
  if (idx === -1) return c.json({ error: 'not_found' }, 404);
  expenses.splice(idx, 1);
  return c.json({ ok: true });
});
