import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  APP_CATALOG_CATEGORIES,
  catalogIconUrl,
  groupCatalogEntries,
  searchCatalog,
  type AppCatalogEntry,
} from "@/lib/app-catalog";

const inputClass =
  "w-full rounded border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-muted";

export function AppCatalogCombobox({
  value,
  onChange,
  onSelect,
  required,
}: {
  value: string;
  onChange: (value: string) => void;
  onSelect: (entry: AppCatalogEntry) => void;
  required?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => searchCatalog(value), [value]);
  const groups = useMemo(() => groupCatalogEntries(results), [results]);

  const close = useCallback(() => {
    setOpen(false);
    setSelectedIndex(0);
  }, []);

  const selectEntry = useCallback(
    (entry: AppCatalogEntry) => {
      onSelect(entry);
      close();
    },
    [onSelect, close],
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [value]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        close();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, close]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setOpen(true);
      return;
    }

    if (!open) return;

    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) =>
        results.length === 0 ? 0 : (i + 1) % results.length,
      );
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) =>
        results.length === 0 ? 0 : (i - 1 + results.length) % results.length,
      );
      return;
    }

    if (e.key === "Enter" && results.length > 0) {
      e.preventDefault();
      selectEntry(results[selectedIndex]);
    }
  }

  let flatIndex = 0;

  return (
    <div ref={containerRef} className="relative">
      <input
        ref={inputRef}
        type="text"
        name="title"
        placeholder="Title"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        required={required}
        autoComplete="off"
        className={inputClass}
      />

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-lg border border-border bg-surface shadow-lg">
          <div className="scrollbar-hidden max-h-64 overflow-y-auto">
            {results.length === 0 ? (
              <p className="px-3 py-4 font-console text-xs text-muted">
                No matching tools
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.label}>
                  <p className="px-3 py-1.5 font-console text-xs text-muted">
                    {group.label}
                  </p>
                  <ul className="divide-y divide-border">
                    {group.items.map((entry) => {
                      const index = flatIndex++;
                      const selected = index === selectedIndex;

                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => selectEntry(entry)}
                            onMouseEnter={() => setSelectedIndex(index)}
                            className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${
                              selected
                                ? "bg-border/40"
                                : "hover:bg-border/20"
                            }`}
                          >
                            <img
                              src={catalogIconUrl(entry.id)}
                              alt=""
                              className="size-5 shrink-0 rounded-full border border-border object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm">{entry.title}</p>
                              <p className="truncate font-console text-xs text-muted">
                                {entry.publicUrl ??
                                  APP_CATALOG_CATEGORIES[entry.category].label}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
