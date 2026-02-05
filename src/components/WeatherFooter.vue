<script setup lang="ts">
  import { computed } from 'vue';

  const year = computed(() => new Date().getFullYear());
</script>

<template>
  <footer class="footer__block">
    <div>Предоставлено OpenWeatherMap {{ year }}</div>
  </footer>
</template>

<style lang="scss" scoped>
  .footer__block {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    background-color: $color-gray-light;
    height: 50px;
    padding: 0 16px;
    color: $color-black;
  }
</style>
