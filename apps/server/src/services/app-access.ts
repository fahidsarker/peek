import { eq, sql } from "drizzle-orm";
import { appAccess, apps, db } from "@peek/db";

export type AppAccessEntry = {
  count: number;
  lastAccessedAt: number;
};

export type AppAccessMap = Record<string, AppAccessEntry>;

function toAccessMap(
  rows: { appId: string; count: number; lastAccessedAt: Date }[],
): AppAccessMap {
  const access: AppAccessMap = {};
  for (const row of rows) {
    access[row.appId] = {
      count: row.count,
      lastAccessedAt: row.lastAccessedAt.getTime(),
    };
  }
  return access;
}

export async function getAppAccess(userId: string): Promise<AppAccessMap> {
  const rows = await db.query.appAccess.findMany({
    where: eq(appAccess.userId, userId),
    columns: {
      appId: true,
      count: true,
      lastAccessedAt: true,
    },
  });

  return toAccessMap(rows);
}

export async function recordAppAccess(
  userId: string,
  appId: string,
): Promise<AppAccessMap | { error: string }> {
  const app = await db.query.apps.findFirst({
    where: eq(apps.id, appId),
    columns: { id: true },
  });

  if (!app) {
    return { error: "App not found" };
  }

  const now = new Date();

  await db
    .insert(appAccess)
    .values({
      userId,
      appId,
      count: 1,
      lastAccessedAt: now,
    })
    .onConflictDoUpdate({
      target: [appAccess.userId, appAccess.appId],
      set: {
        count: sql`${appAccess.count} + 1`,
        lastAccessedAt: now,
      },
    });

  return getAppAccess(userId);
}
