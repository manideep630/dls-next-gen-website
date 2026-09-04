"use client";

import * as React from "react";
import {
  Save,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import {
  listWebsiteStatistics,
  updateWebsiteStatistic,
  type WebsiteStatRow,
} from "@/app/admin/actions";

// ---- Local defaults used as fallback when DB table doesn't exist yet ----
const DEFAULT_STATS: WebsiteStatRow[] = [
  { id: "1", key: "institutions",      value: "100+", label: "Institutions",        sort_order: 1, created_at: null, updated_at: null },
  { id: "2", key: "students_reached",  value: "5K+",  label: "Students Reached",   sort_order: 2, created_at: null, updated_at: null },
  { id: "3", key: "events_conducted",  value: "80+",  label: "Events Conducted",   sort_order: 3, created_at: null, updated_at: null },
  { id: "4", key: "certificates_awarded", value: "5K+", label: "Certificates Awarded", sort_order: 4, created_at: null, updated_at: null },
];

type RowState = { key: string; value: string; label: string; dirty: boolean };
type SaveStatus = "idle" | "saving" | "success" | "error";

export function StatisticsClient() {
  const [rows, setRows] = React.useState<RowState[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [saveStatus, setSaveStatus] = React.useState<SaveStatus>("idle");
  const [saveError, setSaveError] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const res = await listWebsiteStatistics();
    if (res.ok && res.data && res.data.length > 0) {
      setRows(
        res.data.map((r) => ({
          key: r.key,
          value: r.value,
          label: r.label,
          dirty: false,
        }))
      );
    } else {
      // Table may not exist yet — use fallback so page doesn't break
      setRows(
        DEFAULT_STATS.map((r) => ({
          key: r.key,
          value: r.value,
          label: r.label,
          dirty: false,
        }))
      );
      if (!res.ok) {
        setLoadError(res.error ?? "Table not found. Run the SQL setup first.");
      }
    }
    setLoading(false);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const update = (key: string, field: "value" | "label", val: string) => {
    setRows((prev) =>
      prev.map((r) =>
        r.key === key ? { ...r, [field]: val, dirty: true } : r
      )
    );
    // Clear any previous save feedback when user edits
    setSaveStatus("idle");
    setSaveError(null);
  };

  const handleSave = async () => {
    const dirty = rows.filter((r) => r.dirty);
    if (dirty.length === 0) return;

    setSaveStatus("saving");
    setSaveError(null);

    const errors: string[] = [];
    for (const r of dirty) {
      const res = await updateWebsiteStatistic(r.key, r.value, r.label);
      if (!res.ok) {
        errors.push(`${r.label}: ${res.error}`);
      }
    }

    if (errors.length > 0) {
      setSaveStatus("error");
      setSaveError(errors.join(" | "));
    } else {
      setSaveStatus("success");
      setRows((prev) => prev.map((r) => ({ ...r, dirty: false })));
      // Auto-clear success banner after 3 s
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  const hasDirty = rows.some((r) => r.dirty);
  const isSaving = saveStatus === "saving";

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 text-gray-500">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="text-sm">Loading statistics…</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Load error banner */}
      {loadError && (
        <div className="rounded-xl border border-amber-300/60 bg-amber-50 p-4 flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm text-amber-800">Database table not ready</p>
            <p className="text-xs text-amber-700 mt-0.5">{loadError}</p>
            <p className="text-xs text-amber-700 mt-1">
              Run the SQL setup in Supabase first, then{" "}
              <button
                type="button"
                onClick={load}
                className="underline underline-offset-2 hover:text-amber-900"
              >
                reload
              </button>
              .
            </p>
          </div>
        </div>
      )}

      {/* Stats form */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900">
              Homepage Statistics
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              These four counters are displayed on the public homepage.
            </p>
          </div>
          <button
            type="button"
            onClick={load}
            title="Reload from database"
            className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-gray-400 hover:text-navy-900 hover:bg-gray-100 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {rows.map((row) => (
            <div key={row.key} className="flex flex-col sm:flex-row sm:items-center gap-4 px-6 py-4">
              {/* Key badge */}
              <div className="w-full sm:w-40 flex-shrink-0">
                <span className="inline-flex items-center rounded-md bg-navy-50 px-2.5 py-1 text-xs font-mono font-semibold text-navy-700">
                  {row.key}
                </span>
              </div>

              {/* Label field */}
              <div className="flex-1 min-w-0">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Label
                </label>
                <input
                  type="text"
                  value={row.label}
                  onChange={(e) => update(row.key, "label", e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-medium text-navy-900 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-200 transition-colors"
                  placeholder="e.g. Institutions"
                />
              </div>

              {/* Value field */}
              <div className="w-full sm:w-36 flex-shrink-0">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Value
                </label>
                <input
                  type="text"
                  value={row.value}
                  onChange={(e) => update(row.key, "value", e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-bold text-gold-600 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-200 transition-colors"
                  placeholder="e.g. 150+"
                />
              </div>

              {/* Dirty indicator */}
              {row.dirty && (
                <div className="sm:w-6 flex-shrink-0">
                  <span className="inline-block h-2 w-2 rounded-full bg-amber-400" title="Unsaved change" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Save status messages */}
          {saveStatus === "success" && (
            <div className="flex items-center gap-2 text-success-700">
              <CheckCircle2 className="h-4 w-4" />
              <span className="text-sm font-medium">All changes saved successfully.</span>
            </div>
          )}
          {saveStatus === "error" && (
            <div className="flex items-start gap-2 text-error-700">
              <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span className="text-sm font-medium">{saveError}</span>
            </div>
          )}
          {saveStatus === "idle" && hasDirty && (
            <span className="text-xs text-amber-600 font-medium">
              You have unsaved changes.
            </span>
          )}

          <div className="sm:ml-auto">
            <button
              type="button"
              onClick={handleSave}
              disabled={!hasDirty || isSaving}
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed px-5 py-2.5 text-sm font-bold text-navy-900 shadow-sm shadow-gold-500/20 transition-all active:scale-[0.98]"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Live preview */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900">
            Live Preview
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            How these stats currently appear on the homepage.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-gray-100">
          {rows.map((row) => (
            <div
              key={row.key}
              className="flex flex-col items-center text-center bg-white px-4 py-6"
            >
              <div className="font-display font-extrabold text-3xl text-navy-900 leading-none mb-1.5">
                {row.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                {row.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
