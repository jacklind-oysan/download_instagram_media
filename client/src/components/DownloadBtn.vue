<template>
  <button @click="download">Download</button>
</template>

<script setup>
const props = defineProps({
  url: String,
  urls: Array
});

const download = () => {
  const urlToDownload = props.url || props.urls?.[0];
  if (urlToDownload) {
    window.open(urlToDownload, '_blank');
  }
};
</script>
