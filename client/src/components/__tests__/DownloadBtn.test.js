import { mount } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import DownloadBtn from '../DownloadBtn.vue';

describe('DownloadBtn', () => {
  let originalCreateElement;

  beforeEach(() => {
    originalCreateElement = Document.prototype.createElement;
  });

  afterEach(() => {
    Document.prototype.createElement = originalCreateElement;
  });

  it('triggers download on click', async () => {
    const mockClick = vi.fn();
    Document.prototype.createElement = vi.fn((tag) => {
      if (tag === 'a') return { click: mockClick, href: '', download: '' };
      return originalCreateElement.call(document, tag);
    });

    const wrapper = mount(DownloadBtn, {
      props: { type: 'video', url: 'https://example.com/video.mp4', filename: 'video.mp4' }
    });
    await wrapper.find('button').trigger('click');
    expect(mockClick).toHaveBeenCalled();
  });

  it('shows correct button text based on type', () => {
    const wrapper = mount(DownloadBtn, {
      props: { type: 'video', url: 'https://example.com/video.mp4', filename: 'video.mp4' }
    });
    expect(wrapper.find('button').text()).toContain('Video');
  });
});