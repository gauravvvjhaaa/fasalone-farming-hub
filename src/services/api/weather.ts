import { z } from 'zod';
import { apiRequest, apiBaseUrl, demoRequest } from './client';
import { demoEnvelope, demoWeather } from './demo';
import {
  alertRecordSchema,
  weatherRecordSchema,
  type AlertRecord,
  type WeatherRecord,
} from '@/types/api';

const alertsSchema = z.array(alertRecordSchema);
const demoWeatherRequest = () => demoRequest(() => Promise.resolve(demoEnvelope(demoWeather)));

export const weatherService = {
  current: (district: string): Promise<import('@/types/api').ApiEnvelope<WeatherRecord>> =>
    apiBaseUrl
      ? apiRequest('/weather/current', { district }, {}, weatherRecordSchema)
      : demoWeatherRequest(),
  forecast: (district: string): Promise<import('@/types/api').ApiEnvelope<WeatherRecord>> =>
    apiBaseUrl
      ? apiRequest('/weather/forecast', { district }, {}, weatherRecordSchema)
      : demoWeatherRequest(),
  rainfall: (district: string): Promise<import('@/types/api').ApiEnvelope<WeatherRecord>> =>
    apiBaseUrl
      ? apiRequest('/weather/rainfall', { district }, {}, weatherRecordSchema)
      : demoWeatherRequest(),
  alerts: (district: string): Promise<import('@/types/api').ApiEnvelope<AlertRecord[]>> =>
    apiBaseUrl
      ? apiRequest('/weather/alerts', { district }, {}, alertsSchema)
      : demoRequest(() => Promise.resolve(demoEnvelope<AlertRecord[]>([]))),
};
