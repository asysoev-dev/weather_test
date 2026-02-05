<script setup lang="ts">
  import { useWeather } from '@/composables/useWeather';
  import { computed } from 'vue';

  const { weatherInCurrentCity: weather, weatherIconUrl, isWeatherLoading } = useWeather();

  const temperature = computed(() => {
    return weather.value ? weather.value.main.temp.toFixed(0) : 0;
  });
  const description = computed(() => {
    if (!weather.value || !weather.value.weather[0]?.description) {
      return '';
    }

    const desc = weather.value.weather[0].description;
    return desc.charAt(0).toUpperCase() + desc.slice(1);
  });
  const wind = computed(() => {
    return weather.value ? weather.value.wind.speed.toFixed(0) : '';
  });
  const humidity = computed(() => {
    return weather.value ? weather.value.main.humidity.toFixed(0) : '';
  });
</script>

<template>
  <main
    class="weather__block"
    v-loading="isWeatherLoading"
    element-loading-text="Загрузка погодных данных..."
  >
    <div class="weather__widget">
      <div v-if="weather" class="weather__widget_left">
        {{ temperature }} C°
        <img :src="weatherIconUrl" alt="weather_status" />
      </div>
      <div v-if="weather" class="weather__widget_right">
        <div class="weather__widget_info">{{ description }}</div>
        <div class="weather__widget_info">
          <strong>{{ wind }} м/с</strong> ветер
        </div>
        <div class="weather__widget_info">
          <strong>{{ humidity }} %</strong> влажность
        </div>
      </div>
      <div v-if="!weather" class="weather__widget_empty">
        Нет данных о погоде
      </div>
    </div>
  </main>
</template>

<style lang="scss" scoped>
  .weather__block {
    flex: 1;
    display: flex;
    align-items: center;
    min-width: min-content;
  }
  .weather__widget {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    min-height: 168px;
    background-color: $color-blue-light;
    border-radius: 6px;
    padding: 16px;
    gap: 16px;
    &_left,
    &_right {
      min-width: max-content;
    }
    &_left {
      flex: 1;
      border: 2px solid $color-white;
      border-radius: 4px;
      height: 50%;
      color: $color-white;
      font-size: 70px;
      padding: 16px;
      display: flex;
      align-items: center;
    }
    &_right {
      flex: 2;
      height: 50%;
      color: $color-white;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    &_info {
      font-size: 24px;
    }
    &_empty {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: $color-white;
      font-size: 24px;
    }
  }
</style>
