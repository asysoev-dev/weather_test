<script setup lang="ts">
  import { useWeather } from '@/composables/useWeather';
  import { searchCities } from '@/services/weatherApi';
  import { CityData } from '@/types/weather';
  import { computed, ref, watchEffect } from 'vue';

  const { currentCity, currentCities, setCurrentCity, isShowCityDialog, setIsShowCityDialog } =
    useWeather();

  type SearchResult = Omit<CityData, 'local_names' | 'state'> & {
    fullName: string;
  };

  const localCityData = ref<CityData | null>(null);

  const setCity = (): void => {
    if (localCityData.value) {
      setCurrentCity(localCityData.value);
      setIsShowCityDialog(false);
      resetCity();
    }
  };

  const querySearch = async (queryString: string): Promise<SearchResult[]> => {
    const response = await searchCities(queryString);
    return response.map((city: CityData): SearchResult => {
      return {
        fullName: `${city.local_names?.ru || city.name}, ${city.state || ''}, (${city.country || ''})`,
        name: city.name,
        lat: city.lat,
        lon: city.lon,
        country: city.country || '',
      };
    });
  };
  const handleSelect = (selectedValue: CityData) => {
    setCurrentCity(selectedValue);
    setIsShowCityDialog(false);
    resetCity();
  };

  const resetCity = (): void => {
    localCityData.value = null;
  };
  watchEffect(async () => {
    if (currentCities.value.length) {
      setIsShowCityDialog(true);
    }
  });

  const cityName = computed({
    get: () => localCityData.value?.name || '',
    set: (value: string) => {
      if (!localCityData.value) {
        localCityData.value = {
          name: value,
          lat: 0,
          lon: 0,
          country: '',
        };
      } else {
        localCityData.value.name = value;
      }
    },
  });
</script>

<template>
  <el-dialog
    v-model="isShowCityDialog"
    title="Выбор населенного пункта"
    align-center
    class="wheather__dialog"
  >
    <el-select
      v-if="!currentCity && currentCities.length"
      v-model="localCityData"
      placeholder="Выберете населенный пункт"
    >
      <el-option
        v-for="(city, idx) in currentCities"
        :key="city.name + idx"
        :label="city.name"
        :value="city"
      />
    </el-select>

    <el-autocomplete
      v-else
      v-model="cityName"
      :fetch-suggestions="querySearch"
      :trigger-on-focus="false"
      :debounce="500"
      value-key="fullName"
      placeholder="Введите название населенного пункта"
      @select="handleSelect"
    />

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="setIsShowCityDialog(false)">Отмена</el-button>
        <el-button type="primary" :disabled="!localCityData" @click="setCity()">Выбрать</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss">
  .wheather__dialog {
    width: 50%;
    @media (max-width: 480px) {
      width: 90%;
    }
  }
</style>
