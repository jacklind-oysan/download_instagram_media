<template>
  <div class="media-preview">
    <video v-if="type === 'video'" controls :src="mediaUrl" :poster="thumbnail" />
    <div v-else class="image-gallery">
      <img v-for="(url, i) in mediaUrls" :key="i" :src="url" />
    </div>
    <p v-if="caption" class="caption">{{ caption }}</p>
  </div>
</template>

<script setup>
defineProps({
  type: String,
  mediaUrl: String,
  thumbnail: String,
  mediaUrls: Array,
  caption: String
});
</script>
