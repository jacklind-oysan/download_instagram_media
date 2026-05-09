<template>
  <div class="media-preview">
    <video v-if="data.type === 'video'" :src="data.mediaUrl" controls />
    <img v-else-if="data.type === 'image'" :src="data.mediaUrls[0]" alt="Preview" />
    <p v-if="data.caption">{{ data.caption }}</p>
    <DownloadBtn v-if="data.type === 'video'" :url="data.mediaUrl" />
    <DownloadBtn v-else :urls="data.mediaUrls" />
  </div>
</template>

<script setup>
import DownloadBtn from './DownloadBtn.vue';

defineProps({
  data: Object
});
</script>
