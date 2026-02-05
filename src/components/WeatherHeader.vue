<script setup lang="ts">
  import { useWeather } from '@/composables/useWeather';
  import { computed, onMounted, ref } from 'vue';

  const { currentCity, setIsShowCityDialog } = useWeather();
  const isSecureContext = ref(false);
  const isMobile = ref(false);

  const changeCity = () => {
    setIsShowCityDialog(true);
  };

  onMounted(() => {
    isSecureContext.value = window.isSecureContext;
    isMobile.value = /mobile|android|iphone/i.test(navigator.userAgent);
  });

  const showWarning = computed(() => {
    return !isSecureContext.value && isMobile.value && !currentCity.value?.name;
  });
</script>

<template>
  <header>
    <div class="wheater__header">
      <h1 class="heder__text">Прогноз погоды</h1>
      <div class="location">
        <el-icon class="icon__location"><Location /></el-icon>
        <el-link type="primary" @click="changeCity">
          {{ currentCity?.name || 'Не выбран' }}</el-link
        >
      </div>
    </div>

    <div v-if="showWarning" class="warning__mobile">
      Вы используете http протокол на мобильном устройстве! Поэтому геолокация может не работать!
      Выберете город вручную.
    </div>
  </header>
</template>

<style lang="scss" scoped>
  .wheater__header {
    display: flex;
    color: $color-black;
    justify-content: space-between;
    &_text {
      font-size: 20px;
    }

    @media (max-width: 480px) {
      flex-direction: column;
      gap: 16px;
    }
  }

  .location {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    width: max-content;
  }
  .icon__location {
    font-size: 20px;
    color: $color-gray;
  }
  .warning__mobile {
    background-color: #ffb730;
    color: $color-white;
    padding: 16px;
    border-radius: 6px;
    margin-top: 16px;
  }
</style>
