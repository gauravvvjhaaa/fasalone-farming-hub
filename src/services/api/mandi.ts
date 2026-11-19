import { z } from 'zod';
import { apiRequest, apiBaseUrl, demoRequest } from './client';
import { demoEnvelope, demoMandis } from './demo';
import { mandiRecordSchema, type MandiRecord } from '@/types/api';

const recordsSchema = z.array(mandiRecordSchema);

export const mandiService = {
  list: (district: string) =>
    apiBaseUrl
      ? apiRequest('/mandis', { district }, {}, recordsSchema)
      : demoRequest(() =>
          Promise.resolve(demoEnvelope(demoMandis.filter((row) => row.district === district))),
        ),
  prices: (district: string, commodity = '', variety = '') =>
    apiBaseUrl
      ? apiRequest('/mandis/prices', { district, commodity, variety }, {}, recordsSchema)
      : demoRequest(() =>
          Promise.resolve(
            demoEnvelope(
              demoMandis.filter(
                (row) =>
                  row.district === district &&
                  (!commodity || row.commodity === commodity) &&
                  (!variety || row.variety === variety),
              ),
            ),
          ),
        ),
};
