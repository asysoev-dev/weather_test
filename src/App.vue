<script setup lang="ts">
import WeatherHeader from "./components/WeatherHeader.vue";
import WeatherBlock from "./components/WeatherBlock.vue";
import WeatherFooter from "./components/WeatherFooter.vue";
</script>
<template>
  <div class="container">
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
