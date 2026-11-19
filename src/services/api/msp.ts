import { z } from 'zod';
import { apiRequest, apiBaseUrl, demoRequest } from './client';
import { referenceEnvelope } from './demo';
import { mspSeed } from './msp-seed';
import { mspRecordSchema, type ApiEnvelope, type MspRecord } from '@/types/api';

export const mspService = {
  list: (): Promise<ApiEnvelope<MspRecord[]>> =>
    apiBaseUrl
      ? apiRequest<MspRecord[]>('/msp', {}, {}, z.array(mspRecordSchema))
      : demoRequest(() => Promise.resolve(referenceEnvelope(mspSeed, 'verified'))),
};
