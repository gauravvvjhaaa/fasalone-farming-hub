import { z } from 'zod';
import { apiRequest, apiBaseUrl, demoRequest } from './client';
import { referenceEnvelope, schemeDirectory } from './demo';
import { schemeRecordSchema, type ApiEnvelope, type SchemeRecord } from '@/types/api';

export const schemesService = {
  list: (): Promise<ApiEnvelope<SchemeRecord[]>> =>
    apiBaseUrl
      ? apiRequest<SchemeRecord[]>('/schemes', {}, {}, z.array(schemeRecordSchema))
      : demoRequest(() => Promise.resolve(referenceEnvelope(schemeDirectory, 'unverified'))),
  detail: (id: string) =>
    apiBaseUrl
      ? apiRequest(`/schemes/${encodeURIComponent(id)}`, {}, {}, schemeRecordSchema)
      : demoRequest(() =>
          Promise.resolve(
            referenceEnvelope<SchemeRecord | null>(
              schemeDirectory.find((row) => row.id === id) ?? null,
              'unverified',
            ),
          ),
        ),
};
