import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import HomePage from './HomePage.vue';

describe('HomePage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => {
        if (url.includes('summary')) {
          return Promise.resolve({ json: () => Promise.resolve({ total: 0 }) });
        }
        return Promise.resolve({ json: () => Promise.resolve([]) });
      }),
    );
  });

  it('renders heading', () => {
    const wrapper = mount(HomePage);
    expect(wrapper.get('h1').text()).toBe('Chi tiêu gia đình');
  });
});
