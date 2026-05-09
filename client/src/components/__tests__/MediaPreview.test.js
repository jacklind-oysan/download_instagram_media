import { mount } from '@vue/test-utils';
import MediaPreview from '../MediaPreview.vue';

test('renders video preview when type is video', () => {
  const wrapper = mount(MediaPreview, {
    props: {
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4',
      thumbnail: 'https://example.com/thumb.jpg'
    }
  });
  expect(wrapper.find('video').exists()).toBe(true);
  expect(wrapper.find('video').attributes('src')).toBe('https://example.com/video.mp4');
});

test('renders image gallery when type is image', () => {
  const wrapper = mount(MediaPreview, {
    props: {
      type: 'image',
      mediaUrls: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg']
    }
  });
  expect(wrapper.findAll('img')).toHaveLength(2);
});

test('displays caption text', () => {
  const wrapper = mount(MediaPreview, {
    props: {
      type: 'video',
      mediaUrl: 'https://example.com/video.mp4',
      caption: 'Test caption'
    }
  });
  expect(wrapper.find('.caption').text()).toBe('Test caption');
});