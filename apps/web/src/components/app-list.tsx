import { FadeIn } from "@/components/fade-in";
import { CacheStatusLabel } from "@/components/cache-status-label";
import { recordAppAccess } from "@/lib/app-access";
import { useAppsStatus } from "@/lib/hooks/use-apps-status";
import type { AppItem } from "@/types/dashboard";

function statusColor(status: string) {
  if (status === "up") return "bg-status-up";
  if (status === "down") return "bg-status-down";
  return "bg-status-unknown";
}

function StatusDot({ status }: { status: string }) {
  return (
    <span
      className={`h-2.5 w-2.5 shrink-0 rounded-full ${statusColor(status)}`}
      title={status}
    />
  );
}

export function AppList({ compact = true }: { compact?: boolean }) {
  const { data: apps = [], status } = useAppsStatus();
  const visibleApps = apps.filter((app) => !app.hideFromDashboard);

  function onAppClick(app: AppItem) {
    recordAppAccess(app.id).catch(() => {});
  }

  if (status === "loading" && visibleApps.length === 0) {
    return <p className="font-console text-sm text-muted">Loading apps...</p>;
  }

  if (visibleApps.length === 0) {
    return (
      <p className="font-console text-sm text-muted">
        No apps yet. Add some in the admin panel.
      </p>
    );
  }

  return (
    <FadeIn className="divide-y divide-border">
      {visibleApps.map((app) =>
        compact ? (
          <a
            key={app.id}
            href={app.publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onAppClick(app)}
            className="flex items-center gap-4 py-2.5 transition-opacity hover:opacity-80 md:py-2"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <img
                src={app.iconUrl}
                alt=""
                className="size-4 shrink-0 object-cover"
              />
              <p className="truncate text-sm">{app.title}</p>
            </div>
            <p className="hidden truncate font-console text-xs text-muted md:block">
              {app.publicUrl}
            </p>
            {app.pingUrl && <StatusDot status={app.lastPingStatus} />}
          </a>
        ) : (
          <a
            key={app.id}
            href={app.publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onAppClick(app)}
            className="flex items-center gap-4 py-4 transition-opacity hover:opacity-80"
          >
            <img
              src={app.iconUrl}
              alt=""
              className="ml-2 h-10 w-10 shrink-0 object-contain"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm">{app.title}</p>
              <p className="truncate font-console text-xs text-muted">
                {app.publicUrl}
              </p>
            </div>
            {app.pingUrl && <StatusDot status={app.lastPingStatus} />}
          </a>
        ),
      )}
    </FadeIn>
  );
}

export function AppListHeader() {
  const { status } = useAppsStatus();
  return <CacheStatusLabel status={status} />;
}
