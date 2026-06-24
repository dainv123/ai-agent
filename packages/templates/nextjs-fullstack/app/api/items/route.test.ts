import { describe, it, expect } from 'vitest';
import { GET } from './route';

describe('GET /api/items', () => {
  it('returns array', async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});
