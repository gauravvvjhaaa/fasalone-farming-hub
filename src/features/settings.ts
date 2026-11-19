export const freshnessHours = { mandi: 48, observation: 3, forecast: 12 } as const;

/** Timestamp freshness for observations and forecast retrieval times. */
export function isStale(
  kind: keyof typeof freshnessHours,
  timestamp: string,
  now = Date.now(),
) {
  const time = Date.parse(timestamp);
  return !Number.isFinite(time) || now - time > freshnessHours[kind] * 3600000;
}

function calendarDayNumber(year: number, month: number, day: number) {
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

/** Mandi reports use calendar dates, compared in Asia/Kolkata rather than UTC hours. */
export function isMandiStale(arrivalDate: string, now = Date.now()): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(arrivalDate);
  if (!match) return true;
  const arrivalDay = calendarDayNumber(Number(match[1]), Number(match[2]), Number(match[3]));
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(new Date(now));
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const today = calendarDayNumber(value('year'), value('month'), value('day'));
  const age = today - arrivalDay;
  return age > 2;
}

export function canCompare(ids: string[]) {
  return new Set(ids).size >= 2 && new Set(ids).size <= 4;
}

export function toggleMarket(ids: string[], id: string) {
  return ids.includes(id)
    ? ids.filter((item) => item !== id)
    : ids.length < 4
      ? [...ids, id]
      : ids;
}

export const districts = [
  ['Ambala', 'अंबाला'],
  ['Bhiwani', 'भिवानी'],
  ['Charkhi Dadri', 'चरखी दादरी'],
  ['Faridabad', 'फरीदाबाद'],
  ['Fatehabad', 'फतेहाबाद'],
  ['Gurugram', 'गुरुग्राम'],
  ['Hisar', 'हिसार'],
  ['Jhajjar', 'झज्जर'],
  ['Jind', 'जींद'],
  ['Kaithal', 'कैथल'],
  ['Karnal', 'करनाल'],
  ['Kurukshetra', 'कुरुक्षेत्र'],
  ['Mahendragarh', 'महेंद्रगढ़'],
  ['Nuh', 'नूंह'],
  ['Palwal', 'पलवल'],
  ['Panchkula', 'पंचकूला'],
  ['Panipat', 'पानीपत'],
  ['Rewari', 'रेवाड़ी'],
  ['Rohtak', 'रोहतक'],
  ['Sirsa', 'सिरसा'],
  ['Sonipat', 'सोनीपत'],
  ['Yamunanagar', 'यमुनानगर'],
] as const;

export function isDistrict(value: unknown): value is string {
  return typeof value === 'string' && districts.some(([name]) => name === value);
}
