<script setup lang="ts"></script>

<template>
  <header class="wheater__header">
    <h1 class="heder__text">Прогноз погоды</h1>
    <div class="location">
      <el-icon class="icon__location"><Location /></el-icon>
      Екатеринбург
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
}
.icon__location {
  font-size: 20px;
  color: $color-gray;
}
</style>
