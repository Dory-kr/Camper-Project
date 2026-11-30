import type { CamperListItem, FilterOption } from './types';

export const DEFAULT_OPTIONS = {
  forms: ['alcove', 'panelTruck', 'fullyIntegrated', 'semiIntegrated'],
  engines: ['diesel', 'petrol', 'hybrid', 'electric'],
  transmissions: ['automatic', 'manual'],
};

const KNOWN_LABELS: Record<string, string> = {
  alcove: 'Alcove',
  panelTruck: 'Panel Van',
  fullyIntegrated: 'Integrated',
  semiIntegrated: 'Semi Integrated',
};

export function prettify(raw: string): string {
  if (!raw) return '';
  if (raw === raw.toUpperCase()) return raw;
  const words = raw
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export const optionLabel = (value: string) => KNOWN_LABELS[value] ?? prettify(value);
export const formDetail = (value: string) => prettify(value);
export const formatPrice = (price: number) => `€${Number(price).toFixed(0)}`;

export function toOptions(list: unknown, fallback: string[]): FilterOption[] {
  const source = Array.isArray(list) && list.length > 0 ? list : fallback;
  return source
    .map((item): FilterOption => {
      if (typeof item === 'string') return { value: item, label: optionLabel(item) };
      const o = (item ?? {}) as Record<string, unknown>;
      const value = String(o.value ?? o.id ?? o.key ?? o.name ?? '');
      const label = typeof o.label === 'string' ? o.label : optionLabel(value);
      return { value, label };
    })
    .filter((o) => o.value !== '');
}

export function amenityList(amenities: unknown): string[] {
  if (Array.isArray(amenities)) {
    return amenities
      .map((a) => {
        if (typeof a === 'string') return prettify(a);
        const o = (a ?? {}) as Record<string, unknown>;
        return prettify(String(o.name ?? o.label ?? o.key ?? ''));
      })
      .filter(Boolean);
  }
  if (amenities && typeof amenities === 'object') {
    return Object.entries(amenities as Record<string, unknown>)
      .filter(([, v]) => Boolean(v))
      .map(([k]) => prettify(k));
  }
  return [];
}

export function coverUrl(cover: CamperListItem['coverImage']): string | undefined {
  if (!cover) return undefined;
  if (typeof cover === 'string') return cover;
  return cover.thumb ?? cover.original;
}