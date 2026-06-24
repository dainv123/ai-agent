import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import HomePage from './HomePage.vue';

describe('HomePage', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: () => Promise.resolve([]),
    }));
  });

  it('renders heading', () => {
    const wrapper = mount(HomePage);
    expect(wrapper.get('h1').text()).toBe('Vibe App');
  });
});
