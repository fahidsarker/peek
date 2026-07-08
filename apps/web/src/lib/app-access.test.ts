import { describe, expect, test } from "bun:test";
import { sortAppsByAccess } from "./app-access";
import type { AppItem } from "@/types/dashboard";

function app(id: string, title: string): AppItem {
  return {
    id,
    title,
    iconUrl: "",
    publicUrl: `https://${id}.example`,
    pingUrl: null,
    hideFromDashboard: false,
    lastPingStatus: "unknown",
  };
}

describe("sortAppsByAccess", () => {
  test("ranks higher access counts first", () => {
    const apps = [app("a", "Alpha"), app("b", "Beta"), app("c", "Gamma")];
    const sorted = sortAppsByAccess(apps, {
      b: { count: 5, lastAccessedAt: 1 },
      a: { count: 2, lastAccessedAt: 2 },
    });

    expect(sorted.map((item) => item.id)).toEqual(["b", "a", "c"]);
  });

  test("preserves original order when access counts tie", () => {
    const apps = [app("a", "Alpha"), app("b", "Beta"), app("c", "Gamma")];
    const sorted = sortAppsByAccess(apps, {
      a: { count: 3, lastAccessedAt: 1 },
      b: { count: 3, lastAccessedAt: 2 },
    });

    expect(sorted.map((item) => item.id)).toEqual(["a", "b", "c"]);
  });

  test("keeps unaccessed apps after accessed apps in original order", () => {
    const apps = [app("a", "Alpha"), app("b", "Beta"), app("c", "Gamma")];
    const sorted = sortAppsByAccess(apps, {
      c: { count: 1, lastAccessedAt: 1 },
    });

    expect(sorted.map((item) => item.id)).toEqual(["c", "a", "b"]);
  });
});
