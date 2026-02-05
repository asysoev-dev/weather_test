<script setup lang="ts">
  import WeatherDialog from './components/WeatherDialog.vue';
  import WeatherHeader from './components/WeatherHeader.vue';
  import WeatherBlock from './components/WeatherBlock.vue';
  import WeatherFooter from './components/WeatherFooter.vue';

  import { onMounted } from 'vue';
  import { useWeather } from '@/composables/useWeather';

  const { getCity } = useWeather();

  onMounted(() => {
    getCity();
  });
</script>
<template>
  <div class="container">
    <WeatherDialog />
    <WeatherHeader />
    <WeatherBlock />
    <WeatherFooter />
  </div>
</template>

<style lang="scss">
  body {
    background: $color-white;
  }

  #app {
    padding: 16px;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    min-height: calc(100dvh - 32px);
    display: flex;
    flex-direction: column;
    gap: 32px;
  }
</style>
