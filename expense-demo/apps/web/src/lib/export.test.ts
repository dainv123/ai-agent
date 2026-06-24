import { describe, it, expect } from 'vitest';
import { buildExportText } from './export';

describe('buildExportText', () => {
  it('formats lines', () => {
    expect(buildExportText([{ name: 'Cafe', amount: 50 }])).toBe('Cafe\t50');
  });
});
