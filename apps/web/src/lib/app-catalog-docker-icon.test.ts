import { describe, expect, test } from "bun:test";
import { catalogIconForDockerImage, catalogIconUrl } from "./app-catalog";

describe("catalogIconForDockerImage", () => {
  test("matches immich server image with tag", () => {
    expect(
      catalogIconForDockerImage("ghcr.io/immich-app/immich-server:release"),
    ).toBe(catalogIconUrl("immich"));
  });

  test("matches gitea image with tag", () => {
    expect(catalogIconForDockerImage("gitea/gitea:latest")).toBe(
      catalogIconUrl("gitea"),
    );
  });

  test("strips digest suffix before matching", () => {
    expect(
      catalogIconForDockerImage(
        "gitea/gitea:latest@sha256:abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
      ),
    ).toBe(catalogIconUrl("gitea"));
  });

  test("matches case-insensitively", () => {
    expect(catalogIconForDockerImage("GITEA/GITEA:Latest")).toBe(
      catalogIconUrl("gitea"),
    );
  });

  test("returns null for unknown images", () => {
    expect(catalogIconForDockerImage("alpine:latest")).toBeNull();
  });
});
