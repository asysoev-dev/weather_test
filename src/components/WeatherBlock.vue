<script setup lang="ts">
import { ref } from "vue";

const windData = ref(8);
const humidityData = ref(40);
const temperatureData = ref(-8);
</script>

<template>
  <main class="weater__block">
    <div class="weater__widget">
      <div class="weater__widget_left">
        {{ temperatureData }} C°
        <img
          src="https://openweathermap.org/payload/api/media/file/11d_n.png"
          alt="weather_status"
        />
      </div>
      <div class="weater__widget_right">
        <div class="weater__widget_info">Пасмурно</div>
        <div class="weater__widget_info">
          <strong>{{ windData }} м/с</strong> ветер
        </div>
        <div class="weater__widget_info">
          <strong>{{ humidityData }} %</strong> влажность
        </div>
      </div>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.weater__block {
  flex: 1;
  display: flex;
  align-items: center;
  min-width: min-content;
}
.weater__widget {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  // height: 500px;
  // height: min-content;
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
    // width: max-content;
    height: 50%;
    color: $color-white;
    font-size: 70px;
    padding: 16px;
    display: flex;
    align-items: center;
  }
  &_right {
    flex: 2;
    // width: max-content;
    height: 50%;
    color: $color-white;
    // padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  &_info {
    font-size: 24px;
  }
}
</style>
