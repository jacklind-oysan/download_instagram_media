<template>
  <div id="app">
    <LinkInput @submit="handleSubmit" />
    <MediaPreview v-if="mediaData" :data="mediaData" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import LinkInput from './components/LinkInput.vue';
import MediaPreview from './components/MediaPreview.vue';
import { validateUrl, parseResponse } from './services/api';

const mediaData = ref(null);

const handleSubmit = async (url) => {
  if (!validateUrl(url)) return;
  const response = await fetch(`/api/download?url=${encodeURIComponent(url)}`);
  const data = await response.json();
  mediaData.value = parseResponse(data);
};
</script>
