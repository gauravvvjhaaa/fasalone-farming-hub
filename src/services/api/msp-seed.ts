import type { MspRecord } from '@/types/api';

// Values checked against the linked Government of India CCEA announcements on PIB.
// A second person must still re-check each amount before public release.
const RABI_2026 = 'https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2173567';
const RABI_2025 = 'https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2065310';
const KHARIF_2025 = 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2131983';

export const mspSeed: MspRecord[] = [
  { crop: 'wheat', season: 'rabi', marketing_year: '2026-27', amount: '2585', source_url: RABI_2026, notification_date: '2025-10-01', verified_at: '2026-11-17' },
  { crop: 'wheat', season: 'rabi', marketing_year: '2025-26', amount: '2425', source_url: RABI_2025, notification_date: '2024-10-16', verified_at: '2026-11-17' },
  { crop: 'mustard', season: 'rabi', marketing_year: '2026-27', amount: '6200', source_url: RABI_2026, notification_date: '2025-10-01', verified_at: '2026-11-17' },
  { crop: 'mustard', season: 'rabi', marketing_year: '2025-26', amount: '5950', source_url: RABI_2025, notification_date: '2024-10-16', verified_at: '2026-11-17' },
  { crop: 'paddy', season: 'kharif', marketing_year: '2025-26', amount: '2369', variety: 'Common', source_url: KHARIF_2025, notification_date: '2025-05-28', verified_at: '2026-11-17' },
  { crop: 'paddy', season: 'kharif', marketing_year: '2024-25', amount: '2300', variety: 'Common', source_url: KHARIF_2025, notification_date: '2024-06-19', verified_at: '2026-11-17' },
];
