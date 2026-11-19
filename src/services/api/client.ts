import type { ZodType } from 'zod';
import { apiEnvelopeSchema, type ApiEnvelope } from '@/types/api';

export const apiBaseUrl = import.meta.env['VITE_API_BASE_URL']?.replace(/\/$/, '') ?? '';
export const demoMode =
  import.meta.env.DEV || import.meta.env['VITE_ENABLE_DEMO'] === 'true';

export type ApiErrorCode =
  | 'NOT_CONNECTED'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'CANCELLED'
  | 'HTTP_ERROR'
  | 'INVALID_RESPONSE';

export class ApiError extends Error {
  constructor(
    public code: ApiErrorCode | string,
    message: string,
    public status?: number,
    public requestId?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type ApiRequestInit = RequestInit & { timeoutMs?: number };

export async function apiRequest<T>(
  path: string,
  params: Record<string, string> = {},
  init: ApiRequestInit = {},
  schema?: ZodType<T>,
): Promise<ApiEnvelope<T>> {
  if (!apiBaseUrl) throw new ApiError('NOT_CONNECTED', 'Data service is not connected');

  const url = new URL(`${apiBaseUrl}/api/v1${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });

  const { timeoutMs = 15000, signal: externalSignal, ...fetchInit } = init;
  const controller = new AbortController();
  let timedOut = false;
  const abortFromCaller = () => controller.abort(externalSignal?.reason);
  if (externalSignal?.aborted) abortFromCaller();
  else externalSignal?.addEventListener('abort', abortFromCaller, { once: true });
  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, { ...fetchInit, signal: controller.signal });
    const text = await response.text();
    let body: unknown = null;
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        throw new ApiError('INVALID_RESPONSE', 'Service returned a non-JSON response', response.status);
      }
    }

    const envelope = apiEnvelopeSchema.safeParse(body);
    if (!response.ok) {
      const serviceError = envelope.success ? envelope.data.error : null;
      throw new ApiError(
        serviceError?.code ?? 'HTTP_ERROR',
        serviceError?.message ?? 'Data could not be loaded',
        response.status,
        serviceError?.request_id,
      );
    }
    if (!envelope.success) {
      throw new ApiError('INVALID_RESPONSE', 'Service response does not match the API contract');
    }
    if (!envelope.data.success) {
      throw new ApiError(
        envelope.data.error?.code ?? 'INVALID_RESPONSE',
        envelope.data.error?.message ?? 'Data could not be loaded',
        response.status,
        envelope.data.error?.request_id,
      );
    }

    if (schema) {
      const validData = schema.safeParse(envelope.data.data);
      if (!validData.success) {
        throw new ApiError('INVALID_RESPONSE', 'Service data does not match the API contract');
      }
      return { ...envelope.data, data: validData.data };
    }
    return { ...envelope.data, data: envelope.data.data as T };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (controller.signal.aborted) {
      if (timedOut) throw new ApiError('TIMEOUT', 'The data service took too long to respond');
      throw new ApiError('CANCELLED', 'The request was cancelled');
    }
    throw new ApiError('NETWORK_ERROR', 'The data service could not be reached');
  } finally {
    clearTimeout(timeout);
    externalSignal?.removeEventListener('abort', abortFromCaller);
  }
}

export function demoRequest<T>(create: () => Promise<ApiEnvelope<T>>): Promise<ApiEnvelope<T>> {
  if (demoMode) return create();
  return Promise.reject(new ApiError('NOT_CONNECTED', 'Data service is not connected'));
}
