export type AppCatalogCategory =
  | "media"
  | "infrastructure"
  | "dev"
  | "communication"
  | "productivity";

export type AppCatalogEntry = {
  id: string;
  title: string;
  category: AppCatalogCategory;
  publicUrl?: string;
  keywords?: string[];
};

export const APP_CATALOG_CATEGORIES: Record<
  AppCatalogCategory,
  { label: string; order: number }
> = {
  media: { label: "Media & arr stack", order: 0 },
  infrastructure: { label: "Infrastructure & homelab", order: 1 },
  dev: { label: "Dev & git", order: 2 },
  communication: { label: "Communication", order: 3 },
  productivity: { label: "Productivity & cloud", order: 4 },
};

export const APP_CATALOG: AppCatalogEntry[] = [
  // Media & arr stack
  { id: "sonarr", title: "Sonarr", category: "media", keywords: ["tv", "arr"] },
  { id: "radarr", title: "Radarr", category: "media", keywords: ["movies", "arr"] },
  { id: "lidarr", title: "Lidarr", category: "media", keywords: ["music", "arr"] },
  { id: "readarr", title: "Readarr", category: "media", keywords: ["books", "arr"] },
  { id: "bazarr", title: "Bazarr", category: "media", keywords: ["subtitles", "arr"] },
  { id: "prowlarr", title: "Prowlarr", category: "media", keywords: ["indexer", "arr"] },
  { id: "whisparr", title: "Whisparr", category: "media", keywords: ["arr"] },
  { id: "plex", title: "Plex", category: "media", keywords: ["streaming"] },
  { id: "jellyfin", title: "Jellyfin", category: "media", keywords: ["streaming"] },
  { id: "emby", title: "Emby", category: "media", keywords: ["streaming"] },
  { id: "qbittorrent", title: "qBittorrent", category: "media", keywords: ["torrent"] },
  { id: "transmission", title: "Transmission", category: "media", keywords: ["torrent"] },
  { id: "deluge", title: "Deluge", category: "media", keywords: ["torrent"] },
  { id: "sabnzbd", title: "SABnzbd", category: "media", keywords: ["usenet", "nzb"] },
  { id: "nzbget", title: "NZBGet", category: "media", keywords: ["usenet", "nzb"] },
  { id: "overseerr", title: "Overseerr", category: "media", keywords: ["requests"] },
  { id: "jellyseerr", title: "Jellyseerr", category: "media", keywords: ["requests"] },
  { id: "ombi", title: "Ombi", category: "media", keywords: ["requests"] },
  { id: "tautulli", title: "Tautulli", category: "media", keywords: ["plex", "stats"] },
  { id: "navidrome", title: "Navidrome", category: "media", keywords: ["music"] },
  { id: "audiobookshelf", title: "Audiobookshelf", category: "media", keywords: ["audiobook"] },
  { id: "immich", title: "Immich", category: "media", keywords: ["photos"] },
  { id: "photoprism", title: "PhotoPrism", category: "media", keywords: ["photos"] },
  { id: "kavita", title: "Kavita", category: "media", keywords: ["ebook", "manga"] },
  { id: "komga", title: "Komga", category: "media", keywords: ["comics", "manga"] },

  // Infrastructure & homelab
  { id: "portainer", title: "Portainer", category: "infrastructure", keywords: ["docker"] },
  { id: "dockge", title: "Dockge", category: "infrastructure", keywords: ["docker", "compose"] },
  { id: "nginx-proxy-manager", title: "Nginx Proxy Manager", category: "infrastructure", keywords: ["npm", "reverse proxy"] },
  { id: "traefik", title: "Traefik", category: "infrastructure", keywords: ["reverse proxy"] },
  { id: "caddy", title: "Caddy", category: "infrastructure", keywords: ["reverse proxy"] },
  { id: "pi-hole", title: "Pi-hole", category: "infrastructure", keywords: ["dns", "adblock", "pihole"] },
  { id: "adguard-home", title: "AdGuard Home", category: "infrastructure", keywords: ["dns", "adblock"] },
  { id: "uptime-kuma", title: "Uptime Kuma", category: "infrastructure", keywords: ["monitoring", "status"] },
  { id: "grafana", title: "Grafana", category: "infrastructure", keywords: ["monitoring", "metrics"] },
  { id: "prometheus", title: "Prometheus", category: "infrastructure", keywords: ["monitoring", "metrics"] },
  { id: "home-assistant", title: "Home Assistant", category: "infrastructure", keywords: ["home automation", "smart home"] },
  { id: "proxmox", title: "Proxmox", category: "infrastructure", keywords: ["virtualization", "hypervisor"] },
  { id: "vaultwarden", title: "Vaultwarden", category: "infrastructure", keywords: ["password", "bitwarden"] },
  { id: "authentik", title: "Authentik", category: "infrastructure", keywords: ["sso", "auth"] },
  { id: "authelia", title: "Authelia", category: "infrastructure", keywords: ["sso", "auth", "2fa"] },
  { id: "keycloak", title: "Keycloak", category: "infrastructure", keywords: ["sso", "auth"] },
  { id: "syncthing", title: "Syncthing", category: "infrastructure", keywords: ["sync", "files"] },
  { id: "nextcloud", title: "Nextcloud", category: "infrastructure", keywords: ["cloud", "files"] },
  { id: "paperless-ngx", title: "Paperless-ngx", category: "infrastructure", keywords: ["documents", "scan"] },
  { id: "mealie", title: "Mealie", category: "infrastructure", keywords: ["recipes"] },
  { id: "n8n", title: "n8n", category: "infrastructure", keywords: ["automation", "workflow"] },
  { id: "it-tools", title: "IT-Tools", category: "infrastructure", keywords: ["utilities"] },

  // Dev & git
  { id: "gitea", title: "Gitea", category: "dev", keywords: ["git"] },
  { id: "forgejo", title: "Forgejo", category: "dev", keywords: ["git"] },
  { id: "gitlab", title: "GitLab", category: "dev", publicUrl: "https://gitlab.com", keywords: ["git", "ci"] },
  { id: "github", title: "GitHub", category: "dev", publicUrl: "https://github.com", keywords: ["git"] },
  { id: "code-server", title: "code-server", category: "dev", keywords: ["vscode", "ide"] },
  { id: "hoppscotch", title: "Hoppscotch", category: "dev", keywords: ["api", "rest"] },
  { id: "sentry", title: "Sentry", category: "dev", publicUrl: "https://sentry.io", keywords: ["errors", "monitoring"] },

  // Communication
  { id: "slack", title: "Slack", category: "communication", publicUrl: "https://slack.com" },
  { id: "discord", title: "Discord", category: "communication", publicUrl: "https://discord.com/app" },
  { id: "telegram", title: "Telegram", category: "communication", publicUrl: "https://web.telegram.org" },
  { id: "element", title: "Element", category: "communication", publicUrl: "https://app.element.io", keywords: ["matrix"] },
  { id: "zoom", title: "Zoom", category: "communication", publicUrl: "https://zoom.us" },
  { id: "google-meet", title: "Google Meet", category: "communication", publicUrl: "https://meet.google.com" },
  { id: "microsoft-teams", title: "Microsoft Teams", category: "communication", publicUrl: "https://teams.microsoft.com" },
  { id: "reddit", title: "Reddit", category: "communication", publicUrl: "https://www.reddit.com" },

  // Productivity & cloud
  { id: "notion", title: "Notion", category: "productivity", publicUrl: "https://www.notion.so" },
  { id: "obsidian", title: "Obsidian", category: "productivity", publicUrl: "https://obsidian.md" },
  { id: "google-drive", title: "Google Drive", category: "productivity", publicUrl: "https://drive.google.com" },
  { id: "google-calendar", title: "Google Calendar", category: "productivity", publicUrl: "https://calendar.google.com" },
  { id: "gmail", title: "Gmail", category: "productivity", publicUrl: "https://mail.google.com" },
  { id: "google-docs", title: "Google Docs", category: "productivity", publicUrl: "https://docs.google.com" },
  { id: "microsoft-outlook", title: "Outlook", category: "productivity", publicUrl: "https://outlook.live.com", keywords: ["outlook"] },
  { id: "microsoft-onedrive", title: "OneDrive", category: "productivity", publicUrl: "https://onedrive.live.com", keywords: ["onedrive"] },
  { id: "todoist", title: "Todoist", category: "productivity", publicUrl: "https://todoist.com" },
  { id: "linear", title: "Linear", category: "productivity", publicUrl: "https://linear.app" },
  { id: "jira", title: "Jira", category: "productivity", publicUrl: "https://www.atlassian.com/software/jira" },
  { id: "atlassian-trello", title: "Trello", category: "productivity", publicUrl: "https://trello.com", keywords: ["trello"] },
  { id: "asana", title: "Asana", category: "productivity", publicUrl: "https://asana.com" },
  { id: "1password", title: "1Password", category: "productivity", publicUrl: "https://1password.com" },
  { id: "bitwarden", title: "Bitwarden", category: "productivity", publicUrl: "https://vault.bitwarden.com" },
  { id: "dropbox", title: "Dropbox", category: "productivity", publicUrl: "https://www.dropbox.com" },
  { id: "spotify", title: "Spotify", category: "productivity", publicUrl: "https://open.spotify.com" },
  { id: "youtube", title: "YouTube", category: "productivity", publicUrl: "https://www.youtube.com" },
  { id: "figma", title: "Figma", category: "productivity", publicUrl: "https://www.figma.com" },
  { id: "excalidraw", title: "Excalidraw", category: "productivity", publicUrl: "https://excalidraw.com" },
];

const CATEGORY_ORDER = Object.entries(APP_CATALOG_CATEGORIES)
  .sort(([, a], [, b]) => a.order - b.order)
  .map(([key]) => key as AppCatalogCategory);

export function catalogIconUrl(id: string): string {
  return `https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/${id}.png`;
}

function matchesQuery(entry: AppCatalogEntry, query: string): boolean {
  const q = query.toLowerCase();
  return (
    entry.title.toLowerCase().includes(q) ||
    entry.id.includes(q) ||
    (entry.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false)
  );
}

export function searchCatalog(query: string, limit = 20): AppCatalogEntry[] {
  const trimmed = query.trim();
  if (!trimmed) {
    const byCategory = new Map<AppCatalogCategory, AppCatalogEntry[]>();
    for (const entry of APP_CATALOG) {
      const list = byCategory.get(entry.category) ?? [];
      if (list.length < 4) list.push(entry);
      byCategory.set(entry.category, list);
    }
    const results: AppCatalogEntry[] = [];
    for (const category of CATEGORY_ORDER) {
      results.push(...(byCategory.get(category) ?? []));
    }
    return results.slice(0, limit);
  }

  return APP_CATALOG.filter((entry) => matchesQuery(entry, trimmed)).slice(
    0,
    limit,
  );
}

export function groupCatalogEntries(
  entries: AppCatalogEntry[],
): { label: string; items: AppCatalogEntry[] }[] {
  const groups: { label: string; items: AppCatalogEntry[] }[] = [];
  for (const category of CATEGORY_ORDER) {
    const items = entries.filter((e) => e.category === category);
    if (items.length > 0) {
      groups.push({
        label: APP_CATALOG_CATEGORIES[category].label,
        items,
      });
    }
  }
  return groups;
}
