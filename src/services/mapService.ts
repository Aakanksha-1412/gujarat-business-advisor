import { BusinessCategoryKey, MappedCompetitors, UserInputFormState } from '../types/index.js';

/**
 * Counts similar businesses on OpenStreetMap (server side only).
 * Returns null when the lookup fails, so the report never shows an invented count.
 */
const HEADERS = { 'User-Agent': 'rural-business-advisor-prototype/1.0' };

const OSM_FILTERS: Record<BusinessCategoryKey, string[]> = {
  dairy: ['[shop=dairy]', '[industrial=dairy]', '[craft=dairy]'],
  retail: ['[shop~"^(convenience|supermarket|general|grocery|kiosk|department_store)$"]'],
  textile: ['[shop~"^(fabric|textiles)$"]', '[craft~"^(weaver|dyer)$"]', '[industrial=textile]'],
  tailoring: ['[shop~"^(tailor|sewing)$"]', '[craft~"^(tailor|dressmaker|embroiderer)$"]'],
  food_processing: ['[shop~"^(spices|confectionery|bakery|farm)$"]', '[industrial~"^(food|mill|oil_mill)$"]', '[craft~"^(oil_mill|grinding_mill|confectionery)$"]'],
  small_manufacturing: ['[craft~"^(metal_construction|blacksmith|welder)$"]', '[shop=agrarian]'],
  handicraft: ['[shop~"^(craft|pottery|gift)$"]', '[craft~"^(pottery|handicraft|jeweller|stonemason)$"]'],
  other: [],
};

const cache = new Map<string, MappedCompetitors>();

async function geocode(query: string, signal: AbortSignal) {
  const params = new URLSearchParams({ q: query, format: 'jsonv2', limit: '1', countrycodes: 'in' });
  const res = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, { headers: HEADERS, signal });
  if (!res.ok) return null;
  const [place] = (await res.json()) as { lat: string; lon: string }[];
  return place ? { lat: Number(place.lat), lon: Number(place.lon) } : null;
}

export async function countMappedCompetitors(input: UserInputFormState): Promise<MappedCompetitors | null> {
  const filters = OSM_FILTERS[input.businessCategory];
  if (!filters.length) return null;

  const clean = (s: string) => s.replace(/\(.*?\)|\bRural\b/g, '').trim();
  const village = clean(input.village);
  const taluka = clean(input.taluka);
  const key = [village, taluka, input.businessCategory].join('|').toLowerCase();
  const hit = cache.get(key);
  if (hit) return hit;

  const signal = AbortSignal.timeout(10000);
  try {
    let around = village;
    let point = await geocode(`${village}, ${taluka}, Gujarat, India`, signal);
    if (!point) {
      // Small villages are often missing, so fall back to the taluka town and say so
      await new Promise((resolve) => setTimeout(resolve, 1100));
      around = taluka;
      point = await geocode(`${taluka}, Gujarat, India`, signal);
    }
    if (!point) return null;

    const area = `(around:10000,${point.lat},${point.lon})`;
    const query = `[out:json][timeout:10];(${filters.map((f) => `nwr${area}${f};`).join('')});out count;`;
    let res: Response;
    // The free server is often full for a moment, so try up to three times
    for (let attempt = 1; ; attempt++) {
      res = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: { ...HEADERS, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ data: query }),
        signal,
      });
      if (res.ok || attempt === 3) break;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const count = Number((await res.json()).elements?.[0]?.tags?.total);
    if (!Number.isFinite(count)) return null;

    const result = { count, around };
    if (cache.size > 500) cache.clear();
    cache.set(key, result);
    return result;
  } catch (error) {
    console.warn('OpenStreetMap lookup failed:', (error as Error).message);
    return null;
  }
}
