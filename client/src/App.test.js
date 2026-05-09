import { mount, flushPromises } from '@vue/test-utils';
import App from './App.vue';
import { vi, describe, test, expect } from 'vitest';

describe('App', () => {
  test('fetches media on form submit', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      json: () => Promise.resolve({
        type: 'video',
        mediaUrl: 'https://example.com/video.mp4'
      })
    });
    
    const wrapper = mount(App);
    await wrapper.find('input').setValue('https://www.instagram.com/reel/ABC123/');
    await wrapper.find('button').trigger('click');
    
    await flushPromises();
    expect(wrapper.find('.media-preview').exists()).toBe(true);
  });
});