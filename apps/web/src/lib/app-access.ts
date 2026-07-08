import type { AppItem } from "@/types/dashboard";

export type AppAccessEntry = {
  count: number;
  lastAccessedAt: number;
};

export type AppAccessMap = Record<string, AppAccessEntry>;

export async function fetchAppAccess(): Promise<AppAccessMap> {
  const res = await fetch("/api/apps/access", { credentials: "include" });
  if (!res.ok) return {};
  const data = (await res.json()) as { access?: AppAccessMap };
  return data.access ?? {};
}

export async function recordAppAccess(appId: string): Promise<AppAccessMap> {
  const res = await fetch(`/api/apps/access/${appId}`, {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) return {};
  const data = (await res.json()) as { access?: AppAccessMap };
  return data.access ?? {};
}

export function sortAppsByAccess(
  apps: AppItem[],
  accessMap: AppAccessMap,
): AppItem[] {
  const order = new Map(apps.map((app, index) => [app.id, index]));

  return [...apps].sort((a, b) => {
    const countDiff =
      (accessMap[b.id]?.count ?? 0) - (accessMap[a.id]?.count ?? 0);
    if (countDiff !== 0) return countDiff;
    return (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0);
  });
}
