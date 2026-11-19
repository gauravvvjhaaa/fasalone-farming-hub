import { apiRequest } from './client';
import { cropResultSchema, type CropResult } from '@/types/api';

export const cropDoctorService = {
  analyze: (crop: string, image: File, signal?: AbortSignal) => {
    const form = new FormData();
    form.set('crop', crop);
    form.set('image', image);
    return apiRequest<CropResult>(
      '/crop-doctor/analyze',
      {},
      { method: 'POST', body: form, signal: signal ?? null, timeoutMs: 60000 },
      cropResultSchema,
    );
  },
  result: (id: string) =>
    apiRequest<CropResult>(
      `/crop-doctor/results/${encodeURIComponent(id)}`,
      {},
      {},
      cropResultSchema,
    ),
};
