import { ref } from 'vue';

export function useLocation() {
  const coords = ref<{ lat: number; lon: number } | null>(null);

  const getCurrentPosition = (): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Местоположение не доступно'));
        return;
      }

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      });
    });
  };

  const getCoords = async () => {
    try {
      const position = await getCurrentPosition();
      coords.value = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };
    } catch (err) {
      let errorMessage = 'Не удалось получить местоположение';
      if (err instanceof GeolocationPositionError) {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage =
              'Доступ к геолокации запрещен. Разрешите доступ в настройках браузера, либо воспользуйтесь ручным поиском';
            break;
          case err.POSITION_UNAVAILABLE:
            errorMessage = 'Информация о местоположении недоступна';
            break;
          case err.TIMEOUT:
            errorMessage = 'Время ожидания получения местоположения истекло';
            break;
        }

        ElNotification({
          title: 'Упс!',
          message: errorMessage,
          type: 'warning',
        });
        throw new Error(errorMessage);
      }
    }
  };

  return {
    getCurrentPosition,
    getCoords,
    coords,
  };
}
