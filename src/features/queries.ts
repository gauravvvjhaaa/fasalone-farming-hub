import { queryOptions } from '@tanstack/react-query';
import { weatherService } from '@/services/api/weather';
import { mandiService } from '@/services/api/mandi';
import { mspService } from '@/services/api/msp';
import { schemesService } from '@/services/api/schemes';
import { ApiError } from '@/services/api/client';

function retryRequest(failureCount: number, error: unknown) {
  return !(error instanceof ApiError && error.code === 'NOT_CONNECTED') && failureCount < 1;
}
const retryDelay = (attempt: number) => Math.min(1000 * 2 ** attempt, 3000);
const policy = { retry: retryRequest, retryDelay } as const;

export const weatherQuery = (district: string) =>
  queryOptions({
    queryKey: ['weather', 'current', district],
    queryFn: () => weatherService.current(district),
    staleTime: 10 * 60 * 1000,
    ...policy,
  });

export const forecastQuery = (district: string) =>
  queryOptions({
    queryKey: ['weather', 'forecast', district],
    queryFn: () => weatherService.forecast(district),
    staleTime: 10 * 60 * 1000,
    ...policy,
  });

export const rainfallQuery = (district: string) =>
  queryOptions({
    queryKey: ['weather', 'rainfall', district],
    queryFn: () => weatherService.rainfall(district),
    staleTime: 10 * 60 * 1000,
    ...policy,
  });

export const alertsQuery = (district: string) =>
  queryOptions({
    queryKey: ['weather', 'alerts', district],
    queryFn: () => weatherService.alerts(district),
    staleTime: 10 * 60 * 1000,
    ...policy,
  });

export const mandiQuery = (district: string) =>
  queryOptions({
    queryKey: ['mandi', district],
    queryFn: () => mandiService.prices(district),
    staleTime: 60 * 60 * 1000,
    ...policy,
  });

export const mspQuery = () =>
  queryOptions({
    queryKey: ['msp'],
    queryFn: () => mspService.list(),
    staleTime: 24 * 60 * 60 * 1000,
    ...policy,
  });

export const schemesQuery = () =>
  queryOptions({
    queryKey: ['schemes'],
    queryFn: () => schemesService.list(),
    staleTime: 24 * 60 * 60 * 1000,
    ...policy,
  });
