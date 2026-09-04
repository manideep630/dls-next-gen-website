"use client";

import * as React from "react";
import { Trophy, Pencil, Trash2 } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import {
  useToast,
  ToastHost,
  ConfirmDialog,
  PageToolbar,
  Modal,
  Input,
  Select,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  EmptyState,
  Loading,
  ErrorState,
  Button,
  Badge,
  Spinner,
  formatDate,
} from "@/components/admin/CrudShared";
import {
  type LeaderboardCategory,
  type LeaderboardEntryRow,
  listLeaderboardEntries,
  createLeaderboardEntry,
  updateLeaderboardEntry,
  deleteLeaderboardEntry,
} from "@/app/admin/actions";
import { cn } from "@/lib/utils";

type FormState = {
  category: LeaderboardCategory | "";
  position: string;
  student_name: string;
  institution_name: string;
};

const EMPTY: FormState = {
  category: "",
  position: "",
  student_name: "",
  institution_name: "",
};

const CATEGORY_OPTIONS = [
  { value: "schools", label: "Schools" },
  { value: "intermediate", label: "Intermediate" },
  { value: "undergraduate", label: "Undergraduate" },
];

const CATEGORY_BADGE: Record<string, "navy" | "gold" | "success"> = {
  schools: "navy",
  intermediate: "gold",
  undergraduate: "success",
};

export function AdminLeaderboardClient() {
  const [rows, setRows] = React.useState<LeaderboardEntryRow[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("");
  const [catFilter, setCatFilter] = React.useState<string>("all");

  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<LeaderboardEntryRow | null>(null);
  const [form, setForm] = React.useState<FormState>(EMPTY);
  const [formErrors, setFormErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [formLoading, setFormLoading] = React.useState(false);

  const [delTarget, setDelTarget] = React.useState<LeaderboardEntryRow | null>(null);
  const [delLoading, setDelLoading] = React.useState(false);

  const { toast, setToast } = useToast();

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await listLeaderboardEntries();
    if (res.ok) {
      setRows(res.data ?? []);
    } else {
      setRows([]);
      setError(res.error);
    }
    setLoading(false);
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY);
    setFormErrors({});
    setFormOpen(true);
  };

  const openEdit = (row: LeaderboardEntryRow) => {
    setEditing(row);
    setForm({
      category: (row.category as LeaderboardCategory) ?? "",
      position:
        row.position ?? row.position === 0 ? String(row.position) : "",
      student_name: row.student_name ?? "",
      institution_name: row.institution_name ?? "",
    });
    setFormErrors({});
    setFormOpen(true);
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.category) errs.category = "Category is required.";
    if (!form.student_name.trim()) errs.student_name = "Student name is required.";
    if (!form.institution_name.trim()) errs.institution_name = "School / College is required.";
    if (!form.position) errs.position = "Position is required.";
    else if (isNaN(Number(form.position)) || Number(form.position) < 1)
      errs.position = "Must be a positive number.";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormLoading(true);
    const payload = {
      category: form.category,
      position: Number(form.position),
      student_name: form.student_name,
      institution_name: form.institution_name,
    };
    const res = editing
      ? await updateLeaderboardEntry(editing.id, payload)
      : await createLeaderboardEntry(payload);
    setFormLoading(false);
    if (res.ok) {
      setToast({ kind: "success", message: res.message || "Saved." });
      setFormOpen(false);
      await load();
    } else {
      setToast({ kind: "error", message: res.error });
    }
  };

  const confirmDelete = async () => {
    if (!delTarget) return;
    setDelLoading(true);
    const res = await deleteLeaderboardEntry(delTarget.id);
    setDelLoading(false);
    if (res.ok) {
      setToast({ kind: "success", message: res.message || "Deleted." });
      setDelTarget(null);
      await load();
    } else {
      setToast({ kind: "error", message: res.error });
    }
  };

  const filtered = React.useMemo(() => {
    if (!rows) return [];
    const q = filter.trim().toLowerCase();
    return rows.filter((r) => {
      if (catFilter !== "all" && r.category !== catFilter) return false;
      if (!q) return true;
      return (
        (r.student_name ?? "").toLowerCase().includes(q) ||
        (r.institution_name ?? "").toLowerCase().includes(q)
      );
    });
  }, [rows, filter, catFilter]);

  const totalCount = rows?.length ?? 0;

  const content = (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-display font-bold text-navy-900">
            Leaderboard Entries
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 tabular-nums">
            {totalCount} {totalCount === 1 ? "entry" : "entries"} · Curated manually for the public showcase
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <Select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            options={[
              { value: "all", label: "All Categories" },
              ...CATEGORY_OPTIONS,
            ]}
            className="sm:w-48"
          />
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search students, schools…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <Button type="button" onClick={openCreate} className="sm:w-auto">
            <Trophy size={16} className="-ml-1 mr-1.5" aria-hidden="true" />
            <span>Add Entry</span>
          </Button>
        </div>
      </div>

      {loading ? (
        <Loading label="Loading leaderboard…" fullPage />
      ) : error ? (
        <ErrorState
          title="Unable to load leaderboard entries"
          description="Please try again or reload the page."
          error={error}
          retry={() => void load()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Trophy size={32} aria-hidden="true" />}
          title={
            rows && rows.length > 0
              ? "No matching entries"
              : "No leaderboard entries yet"
          }
          description={
            rows && rows.length > 0
              ? "Try adjusting your filters."
              : "Add entries manually to curate the top-performers showcase."
          }
          action={
            rows && rows.length > 0
              ? undefined
              : { label: "Add Leaderboard Entry", onClick: openCreate }
          }
        />
      ) : (
        <Table>
          <TableHeader className="bg-navy-900 text-white">
            <TableRow className="hover:bg-navy-900">
              <TableHead className="text-white w-[100px]">Position</TableHead>
              <TableHead className="text-white">Student</TableHead>
              <TableHead className="text-white">School / College</TableHead>
              <TableHead className="text-white w-[150px]">Category</TableHead>
              <TableHead className="text-white">Added</TableHead>
              <TableHead className="text-white w-[140px] text-right pr-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="tabular-nums font-bold text-navy-900">
                  #{row.position ?? "—"}
                </TableCell>
                <TableCell className="font-semibold text-navy-900 max-w-xs truncate">
                  {row.student_name || (
                    <span className="text-gray-400">—</span>
                  )}
                </TableCell>
                <TableCell className="max-w-xs truncate text-gray-600">
                  {row.institution_name || (
                    <span className="text-gray-400">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={CATEGORY_BADGE[row.category ?? ""] ?? "gray"}
                  >
                    {row.category
                      ? row.category.charAt(0).toUpperCase() +
                        row.category.slice(1)
                      : "—"}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-500 tabular-nums">
                  {row.created_at
                    ? formatDate(new Date(row.created_at))
                    : "—"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="inline-flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => openEdit(row)}
                      className={cn(
                        "text-gray-600 hover:text-navy-800 hover:bg-navy-50"
                      )}
                      aria-label={`Edit entry`}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only sm:ml-1 sm:text-xs">
                        Edit
                      </span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setDelTarget(row)}
                      className={cn(
                        "text-gray-600 hover:text-error-700 hover:bg-error-50"
                      )}
                      aria-label={`Delete entry`}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only sm:ml-1 sm:text-xs">
                        Delete
                      </span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Modal
        isOpen={formOpen}
        onClose={() => !formLoading && setFormOpen(false)}
        title={editing ? "Edit Leaderboard Entry" : "Add Leaderboard Entry"}
        size="lg"
      >
        <form onSubmit={submitForm} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Select
                label="Category *"
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    category: e.target.value as LeaderboardCategory | "",
                  }))
                }
                options={CATEGORY_OPTIONS}
                placeholder="Select category"
                error={formErrors.category}
                required
              />
            </div>
            <div>
              <Input
                label="Position / Rank *"
                type="number"
                min={1}
                value={form.position}
                onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))}
                placeholder="1, 2, 3…"
                error={formErrors.position}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Student Name *"
              value={form.student_name}
              onChange={(e) => setForm((f) => ({ ...f, student_name: e.target.value }))}
              placeholder="Full name"
              error={formErrors.student_name}
              required
              autoFocus
            />
            <Input
              label="School / College *"
              value={form.institution_name}
              onChange={(e) => setForm((f) => ({ ...f, institution_name: e.target.value }))}
              placeholder="Institution name"
              error={formErrors.institution_name}
              required
            />
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
              disabled={formLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={formLoading}>
              {formLoading ? (
                <>
                  <Spinner size="sm" />
                  <span className="ml-2">Saving…</span>
                </>
              ) : editing ? (
                "Save Changes"
              ) : (
                "Add Entry"
              )}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!delTarget}
        onClose={() => !delLoading && setDelTarget(null)}
        onConfirm={() => void confirmDelete()}
        title="Delete this leaderboard entry?"
        description={
          delTarget
            ? `You are about to remove "${
                delTarget.student_name ?? "this entry"
              }" (rank #${delTarget.position ?? "—"}) from the public leaderboard.`
            : undefined
        }
        confirmLabel="Delete Entry"
        isLoading={delLoading}
      />

      <ToastHost toast={toast} />
    </>
  );

  return <div className="w-full">{content}</div>;
}
