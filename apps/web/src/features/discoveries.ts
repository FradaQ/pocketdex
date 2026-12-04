import { catalog } from './catalog';

export type Discoveries = Record<number, string>;
// Retain discoveries from the ten-species demo outside the trial range.
const previousDemoIds = [54, 133, 143, 150];
const discoveryIds = [...catalog.map(({ id }) => id), ...previousDemoIds];
const storageKey = 'pocketdex:demo-discoveries:v1';

export function readDiscoveries(): Discoveries {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    if (typeof data !== 'object' || data === null) return {};
    const records = data as Record<string, unknown>;
    return Object.fromEntries(discoveryIds.flatMap(id => {
      const found = records[id];
      return typeof found === 'string' && Number.isFinite(Date.parse(found)) ? [[id, found]] : [];
    }));
  } catch {
    return {};
  }
}

export function saveDiscoveries(discoveries: Discoveries): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify(discoveries));
    return true;
  } catch {
    return false;
  }
}
