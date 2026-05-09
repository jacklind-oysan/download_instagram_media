import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import LinkInput from '../LinkInput.vue';

describe('LinkInput', () => {
  it('emits submit event with URL on valid input', async () => {
    const wrapper = mount(LinkInput);
    await wrapper.find('input').setValue('https://www.instagram.com/reel/ABC123/');
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('submit')[0][0]).toBe('https://www.instagram.com/reel/ABC123/');
  });

  it('shows error for invalid URL', async () => {
    const wrapper = mount(LinkInput);
    await wrapper.find('input').setValue('not-a-url');
    await wrapper.find('button').trigger('click');
    expect(wrapper.find('.error').text()).toBe('Please enter a valid Instagram URL');
  });
});