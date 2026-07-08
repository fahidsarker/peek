import { describe, expect, test } from "bun:test";
import { buildSearchAppResults } from "./search-results";
import type { AppItem } from "@/types/dashboard";

function app(
  id: string,
  title: string,
  hideFromDashboard = false,
): AppItem {
  return {
    id,
    title,
    iconUrl: "",
    publicUrl: `https://${id}.example`,
    pingUrl: null,
    hideFromDashboard,
    lastPingStatus: "unknown",
  };
}

describe("buildSearchAppResults", () => {
  test("includes hidden apps in empty query results", () => {
    const apps = [app("a", "Alpha"), app("h", "Hidden", true)];
    const results = buildSearchAppResults(apps, "", {});

    expect(results.map((item) => item.id)).toEqual(["a", "h"]);
  });

  test("ranks hidden app first when it has highest access count", () => {
    const apps = [app("a", "Alpha"), app("h", "Hidden", true)];
    const results = buildSearchAppResults(apps, "", {
      h: { count: 10, lastAccessedAt: 1 },
      a: { count: 2, lastAccessedAt: 2 },
    });

    expect(results.map((item) => item.id)).toEqual(["h", "a"]);
  });

  test("filters hidden apps by query when typing", () => {
    const apps = [
      app("a", "Alpha"),
      app("h", "Hidden Vault", true),
      app("b", "Beta", true),
    ];
    const results = buildSearchAppResults(apps, "vault", {});

    expect(results.map((item) => item.id)).toEqual(["h"]);
  });

  test("includes visible apps matching query alongside hidden apps", () => {
    const apps = [
      app("a", "Alpha Vault"),
      app("h", "Hidden Vault", true),
    ];
    const results = buildSearchAppResults(apps, "vault", {
      h: { count: 5, lastAccessedAt: 1 },
      a: { count: 1, lastAccessedAt: 2 },
    });

    expect(results.map((item) => item.id)).toEqual(["h", "a"]);
  });
});
