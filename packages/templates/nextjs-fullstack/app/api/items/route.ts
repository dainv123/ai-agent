import { NextResponse } from 'next/server';
import { z } from 'zod';
import { items } from '@/lib/items';

export function GET() {
  return NextResponse.json(items);
}

const itemSchema = z.object({
  name: z.string().min(1),
  amount: z.number().positive(),
});

export async function POST(request: Request) {
  const body = itemSchema.parse(await request.json());
  const item = { id: crypto.randomUUID(), ...body };
  items.push(item);
  return NextResponse.json(item, { status: 201 });
}
