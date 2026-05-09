<template>
  <div class="link-input">
    <input 
      v-model="url" 
      type="text" 
      placeholder="Paste Instagram URL here..."
      @keyup.enter="handleSubmit"
    />
    <button @click="handleSubmit">Fetch</button>
    <span v-if="error" class="error">{{ error }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { validateUrl } from '../services/api.js';

const emit = defineEmits(['submit']);
const url = ref('');
const error = ref('');

const handleSubmit = () => {
  error.value = '';
  if (!validateUrl(url.value)) {
    error.value = 'Please enter a valid Instagram URL';
    return;
  }
  emit('submit', url.value);
};
</script>