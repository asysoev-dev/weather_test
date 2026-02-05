import { ref, watch } from 'vue';

import { useLocation } from '@/composables/useLocation';
import { getCityByCoords, getWeatherByCoords, getWeatherIconUrl } from '@/services/weatherApi';
import { CityData, WeatherData } from '@/types/weather';

const { coords, getCoords } = useLocation();

const currentCities = ref<CityData[]>([]);
const currentCity = ref<CityData | null>(null);
const weatherInCurrentCity = ref<WeatherData | null>(null);
const weatherIconUrl = ref('https://openweathermap.org/img/wn/03d@2x.png');

const isShowCityDialog = ref(false);
const isWeatherLoading = ref(false);

watch(currentCity, async (newCity, oldCity) => {
  if (newCity?.name !== oldCity?.name && currentCity.value) {
    isWeatherLoading.value = true;
    weatherInCurrentCity.value = await getWeatherByCoords(
      currentCity.value.lat,
      currentCity.value.lon
    );
    const weatherIcon = weatherInCurrentCity.value.weather[0].icon;
    weatherIconUrl.value = getWeatherIconUrl(weatherIcon);
    isWeatherLoading.value = false;
  }
});

export function useWeather() {
  const getCity = async () => {
    isWeatherLoading.value = true;
    try {
      await getCoords();
      if (coords.value) {
        const cityByCoords = await getCityByCoords(coords.value.lat, coords.value.lon);

        if (!cityByCoords.length) {
          return;
        }

        if (cityByCoords.length > 1) {
          // На случай если API вернет больше одного города, запишем в массив чтоб потом дать выбрать нужный город
          currentCities.value.push(...cityByCoords);
        } else {
          currentCity.value = cityByCoords[0];
        }
      }
    } catch (error) {
      console.error('Не удалось определить населенный пункт!', error);
    } finally {
      isWeatherLoading.value = false;
    }
  };

  const setCurrentCity = (city: CityData): void => {
    currentCity.value = city;
  };

  const setIsShowCityDialog = (status: boolean): void => {
    isShowCityDialog.value = status;
  };

  return {
    getCity,
    currentCities,
    currentCity,
    setCurrentCity,
    isShowCityDialog,
    setIsShowCityDialog,
    weatherInCurrentCity,
    weatherIconUrl,
    isWeatherLoading,
  };
}
