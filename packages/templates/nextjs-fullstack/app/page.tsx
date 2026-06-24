'use client';

import { FormEvent, useEffect, useState } from 'react';

type Item = { id: string; name: string; amount: number };

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  async function load() {
    const res = await fetch('/api/items');
    setItems(await res.json());
  }

  async function addItem(e: FormEvent) {
    e.preventDefault();
    await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, amount: Number(amount) }),
    });
    setName('');
    setAmount('');
    await load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <section>
      <h1>Vibe App</h1>
      <p>Quản lý khoản chi — demo template.</p>
      <form onSubmit={addItem} style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0' }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên khoản chi" required />
        <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Số tiền" required />
        <button type="submit">Thêm</button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name} — {item.amount}</li>
        ))}
      </ul>
    </section>
  );
}
