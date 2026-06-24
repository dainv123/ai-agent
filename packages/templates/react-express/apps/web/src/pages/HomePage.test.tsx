import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: () => Promise.resolve([]),
    }));
  });

  it('renders heading', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Vibe App' })).toBeTruthy();
  });
});
