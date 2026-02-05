import axios, { type AxiosError } from 'axios';
import { WeatherData, CityData, ApiError, ErrorResponseData } from '@/types/weather';

const API_KEY = process.env.VUE_APP_WEATHER_API_KEY;
const BASE_URL = process.env.VUE_APP_WEATHER_BASE_URL;
const GEO_URL = `${BASE_URL}/geo/1.0`;
const WEATHER_URL = `${BASE_URL}/data/2.5/weather`;

const handleApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    if (axiosError.response) {
      const status = axiosError.response.status;
      const data = axiosError.response.data as ErrorResponseData;

      if (data?.cod === 400000) {
        //код указан в доке API
        return {
          message: 'Запрос не покрывается вашей подпиской',
          status: 400,
          code: axiosError.code,
          data,
        };
      }
      let message = 'Ошибка сервера';

      switch (status) {
        case 400:
          message = 'Некорректный запрос';
          break;
        case 401:
          message = 'Неверный API ключ';
          break;
        case 404:
          message = 'Данные не найдены';
          break;
        case 429:
          message = 'Превышен лимит запросов';
          break;
        case 500:
        case 503:
        case 504:
          message = 'Ошибка сервера';
          break;
      }

      return {
        message,
        status,
        code: axiosError.code,
        data: axiosError.response.data,
      };
    }

    if (axiosError.request) {
      return {
        message: 'Нет ответа от сервера. Проверьте интернет-соединение',
        code: axiosError.code,
      };
    }
  }

  return {
    message: error instanceof Error ? error.message : 'Неизвестная ошибка',
    code: 'UNKNOWN_ERROR',
  };
};

export const getWeatherByCoords = async (
  lat: number,
  lon: number,
  lang: string = 'ru',
  units: string = 'metric'
): Promise<WeatherData> => {
  try {
    const response = await axios.get<WeatherData>(WEATHER_URL, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        lang,
        units,
      },
    });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const searchCities = async (query: string = '', limit: number = 5): Promise<CityData[]> => {
  try {
    const response = await axios.get<CityData[]>(`${GEO_URL}/direct`, {
      params: {
        q: query,
        appid: API_KEY,
        limit,
      },
    });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getCityByCoords = async (
  lat: number,
  lon: number,
  limit: number = 1
): Promise<CityData[]> => {
  try {
    const response = await axios.get<CityData[]>(`${GEO_URL}/reverse`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        limit,
      },
    });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getWeatherIconUrl = (iconName: string): string => {
  if (!iconName) return '';

  return `https://openweathermap.org/img/wn/${iconName}@2x.png`;
};
