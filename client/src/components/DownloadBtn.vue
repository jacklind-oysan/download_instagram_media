<template>
  <button @click="handleDownload" :disabled="loading">
    <span v-if="loading">Downloading...</span>
    <span v-else>Download {{ type === 'video' ? 'Video' : 'Image(s)' }}</span>
  </button>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  type: String,
  url: [String, Array],
  filename: String
});

const loading = ref(false);

const handleDownload = async () => {
  loading.value = true;
  try {
    const urls = Array.isArray(props.url) ? props.url : [props.url];
    for (const url of urls) {
      const a = document.createElement('a');
      a.href = url;
      a.download = props.filename || 'media';
      a.click();
    }
  } finally {
    loading.value = false;
  }
};
</script>