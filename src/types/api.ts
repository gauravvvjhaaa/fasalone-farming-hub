import { z } from 'zod';

export const dataMetaSchema = z.object({
  source: z.string(),
  source_date: z.string().nullable(),
  fetched_at: z.string().nullable(),
  stale: z.boolean(),
  unit: z.string().nullable(),
  demo: z.boolean().optional(),
  reference: z.enum(['verified', 'unverified']).optional(),
});

export const apiEnvelopeSchema = z.object({
  success: z.boolean(),
  data: z.unknown(),
  meta: dataMetaSchema,
  error: z
    .object({ code: z.string(), message: z.string(), request_id: z.string() })
    .nullable(),
});

export type DataMeta = z.infer<typeof dataMetaSchema>;
export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  meta: DataMeta;
  error: { code: string; message: string; request_id: string } | null;
}

export const mandiRecordSchema = z.object({
  id: z.string(),
  market: z.string(),
  district: z.string(),
  commodity: z.string(),
  variety: z.string().nullable().optional(),
  min_price: z.string().nullable(),
  max_price: z.string().nullable(),
  modal_price: z.string().nullable(),
  arrival_date: z.string(),
  distance_km: z.number().nullable(),
});
export type MandiRecord = z.infer<typeof mandiRecordSchema>;

export const mspRecordSchema = z.object({
  crop: z.string(),
  season: z.string(),
  marketing_year: z.string(),
  amount: z.string(),
  variety: z.string().nullable().optional(),
  source_url: z.string().url(),
  notification_date: z.string(),
  verified_at: z.string(),
});
export type MspRecord = z.infer<typeof mspRecordSchema>;

export const schemeRecordSchema = z.object({
  id: z.string(),
  title: z.string(),
  title_hi: z.string(),
  scope: z.enum(['central', 'haryana']),
  summary: z.string(),
  summary_hi: z.string(),
  benefits: z.array(z.string()),
  benefits_hi: z.array(z.string()).optional(),
  eligibility: z.array(z.string()),
  eligibility_hi: z.array(z.string()).optional(),
  documents: z.array(z.string()),
  documents_hi: z.array(z.string()).optional(),
  application_steps: z.array(z.string()),
  application_steps_hi: z.array(z.string()).optional(),
  official_url: z.string().url(),
  last_verified_at: z.string().nullable(),
});
export type SchemeRecord = z.infer<typeof schemeRecordSchema>;

export const weatherDaySchema = z.object({
  date: z.string(),
  temperature: z.number(),
  rainfall: z.number(),
  probability: z.number().nullable(),
  condition: z.string().optional(),
});
export const weatherRecordSchema = z.object({
  temperature: z.number(),
  humidity: z.number(),
  wind_speed: z.number(),
  condition: z.string(),
  days: z.array(weatherDaySchema),
});
export type WeatherRecord = z.infer<typeof weatherRecordSchema>;
export type WeatherDay = z.infer<typeof weatherDaySchema>;

export const alertRecordSchema = z.object({
  id: z.string(),
  severity: z.string(),
  district: z.string(),
  hazard: z.string(),
  message: z.string(),
  issued_at: z.string(),
  valid_until: z.string(),
});
export type AlertRecord = z.infer<typeof alertRecordSchema>;

export const cropResultSchema = z.object({
  possible_issue: z.string(),
  confidence_category: z.string(),
  explanation: z.string(),
  safe_steps: z.array(z.string()),
  uncertain: z.boolean(),
  model_version: z.string(),
});
export type CropResult = z.infer<typeof cropResultSchema>;
