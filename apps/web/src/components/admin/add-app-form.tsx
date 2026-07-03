import { useState } from "react";
import { AppCatalogCombobox } from "@/components/admin/app-catalog-combobox";
import {
  catalogIconUrl,
  type AppCatalogEntry,
} from "@/lib/app-catalog";

const inputClass =
  "rounded border border-border bg-surface px-3 py-2 text-sm";

async function apiPost(path: string, body: unknown) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  return res.json();
}

const emptyForm = {
  title: "",
  iconUrl: "",
  publicUrl: "",
  pingUrl: "",
  hideFromDashboard: false,
};

export function AddAppForm({
  pending,
  setPending,
  onMessage,
  onRefresh,
}: {
  pending: boolean;
  setPending: (pending: boolean) => void;
  onMessage: (msg: string) => void;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState(emptyForm);

  function handleCatalogSelect(entry: AppCatalogEntry) {
    setForm((prev) => ({
      ...prev,
      title: entry.title,
      iconUrl: catalogIconUrl(entry.id),
      publicUrl: entry.publicUrl ?? "",
    }));
  }

  function resetForm() {
    setForm(emptyForm);
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        const result = await apiPost("/api/admin/apps", {
          title: form.title,
          iconUrl: form.iconUrl,
          publicUrl: form.publicUrl,
          pingUrl: form.pingUrl || "",
          hideFromDashboard: form.hideFromDashboard,
        });
        onMessage(result.error ?? "App created");
        if (!result.error) resetForm();
        await onRefresh();
        setPending(false);
      }}
      className="grid gap-3 rounded-lg border border-border p-4 md:grid-cols-2"
    >
      <AppCatalogCombobox
        value={form.title}
        onChange={(title) => setForm((prev) => ({ ...prev, title }))}
        onSelect={handleCatalogSelect}
        required
      />
      <input
        name="iconUrl"
        placeholder="Icon URL"
        value={form.iconUrl}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, iconUrl: e.target.value }))
        }
        required
        className={inputClass}
      />
      <input
        name="publicUrl"
        placeholder="Public URL"
        value={form.publicUrl}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, publicUrl: e.target.value }))
        }
        required
        className={inputClass}
      />
      <input
        name="pingUrl"
        placeholder="Ping URL (optional)"
        value={form.pingUrl}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, pingUrl: e.target.value }))
        }
        className={inputClass}
      />
      <label className="flex items-center gap-2 font-console text-sm md:col-span-2">
        <input
          type="checkbox"
          name="hideFromDashboard"
          checked={form.hideFromDashboard}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              hideFromDashboard: e.target.checked,
            }))
          }
        />
        Hide from dashboard
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded border border-border px-4 py-2 font-console text-sm"
      >
        Add app
      </button>
    </form>
  );
}
