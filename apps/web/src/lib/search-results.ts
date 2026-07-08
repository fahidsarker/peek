import { sortAppsByAccess, type AppAccessMap } from "@/lib/app-access";
import type { AppItem } from "@/types/dashboard";

export function matchesQuery(text: string, query: string) {
  return text.toLowerCase().includes(query.toLowerCase());
}

export function buildSearchAppResults(
  apps: AppItem[],
  query: string,
  accessMap: AppAccessMap,
): AppItem[] {
  const q = query.trim();
  const matchingApps: AppItem[] = [];

  for (const app of apps) {
    const matches =
      matchesQuery(app.title, q) || matchesQuery(app.publicUrl, q);
    if (!q || matches) {
      matchingApps.push(app);
    }
  }

  return sortAppsByAccess(matchingApps, accessMap);
}
