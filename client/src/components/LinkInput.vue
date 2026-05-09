<template>
  <div class="link-input">
    <input
      type="text"
      v-model="url"
      placeholder="Paste Instagram link here..."
      @keyup.enter="submit"
    />
    <button @click="submit">Download</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const url = ref('');
const emit = defineEmits(['submit']);

const submit = () => {
  emit('submit', url.value);
};
</script>
