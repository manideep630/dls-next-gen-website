"use client";

import * as React from "react";
import { Layers, Pencil, Trash2 } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import {
  useToast,
  ToastHost,
  ConfirmDialog,
  PageToolbar,
  Modal,
  Input,
  Textarea,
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
  Spinner,
  formatDate,
} from "@/components/admin/CrudShared";
import {
  type EventCategoryRow,
  listEventCategories,
  createEventCategory,
  updateEventCategory,
  deleteEventCategory,
} from "@/app/admin/actions";
import { cn } from "@/lib/utils";

type FormState = {
  title: string;
  description: string;
  image_url: string;
  sort_order: string;
};

const EMPTY: FormState = {
  title: "",
  description: "",
  image_url: "",
  sort_order: "",
};

export function AdminEventsClient() {
  const [rows, setRows] = React.useState<EventCategoryRow[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("");

  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<EventCategoryRow | null>(null);
  const [form, setForm] = React.useState<FormState>(EMPTY);
  const [formErrors, setFormErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [formLoading, setFormLoading] = React.useState(false);

  const [delTarget, setDelTarget] = React.useState<EventCategoryRow | null>(null);
  const [delLoading, setDelLoading] = React.useState(false);

  const { toast, setToast } = useToast();

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await listEventCategories();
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

  const openEdit = (row: EventCategoryRow) => {
    setEditing(row);
    setForm({
      title: row.title ?? "",
      description: row.description ?? "",
      image_url: row.image_url ?? "",
      sort_order: row.sort_order ?? row.sort_order === 0 ? String(row.sort_order) : "",
    });
    setFormErrors({});
    setFormOpen(true);
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    else if (form.title.trim().length < 2) errs.title = "Title is too short.";
    if (form.sort_order && isNaN(Number(form.sort_order)))
      errs.sort_order = "Must be a number.";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormLoading(true);
    const payload = {
      title: form.title,
      description: form.description || null,
      image_url: form.image_url || null,
      sort_order: form.sort_order ? Number(form.sort_order) : null,
    };
    const res = editing
      ? await updateEventCategory(editing.id, payload)
      : await createEventCategory(payload);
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
    const res = await deleteEventCategory(delTarget.id);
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
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.title?.toLowerCase().includes(q) ||
        (r.description ?? "").toLowerCase().includes(q)
    );
  }, [rows, filter]);

  const content = (
    <>
      <PageToolbar
        title="Event Categories"
        createLabel="Add Event Category"
        onCreate={openCreate}
        total={rows?.length}
        filter={filter}
        onFilterChange={setFilter}
        filterPlaceholder="Search event categories…"
      />

      {loading ? (
        <Loading label="Loading event categories…" fullPage />
      ) : error ? (
        <ErrorState
          title="Unable to load event categories"
          description="Please try again or reload the page."
          error={error}
          retry={() => void load()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Layers size={32} aria-hidden="true" />}
          title={
            rows && rows.length > 0
              ? "No matching categories"
              : "No event categories yet"
          }
          description={
            rows && rows.length > 0
              ? "Try adjusting your search."
              : "Create your first event category to begin defining competitions and activities."
          }
          action={
            rows && rows.length > 0
              ? undefined
              : { label: "Add Event Category", onClick: openCreate }
          }
        />
      ) : (
        <Table>
          <TableHeader className="bg-navy-900 text-white">
            <TableRow className="hover:bg-navy-900">
              <TableHead className="text-white w-[80px]">Order</TableHead>
              <TableHead className="text-white">Title</TableHead>
              <TableHead className="text-white">Description</TableHead>
              <TableHead className="text-white">Last Updated</TableHead>
              <TableHead className="text-white w-[140px] text-right pr-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="tabular-nums text-gray-500">
                  {row.sort_order ?? "—"}
                </TableCell>
                <TableCell className="font-semibold text-navy-900 max-w-xs truncate">
                  {row.title}
                </TableCell>
                <TableCell className="max-w-md truncate text-gray-600">
                  {row.description || (
                    <span className="text-gray-400">—</span>
                  )}
                </TableCell>
                <TableCell className="text-gray-500 tabular-nums">
                  {row.updated_at || row.created_at
                    ? formatDate(new Date(row.updated_at || row.created_at!))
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
                      aria-label={`Edit ${row.title}`}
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
                      aria-label={`Delete ${row.title}`}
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
        title={editing ? "Edit Event Category" : "Add Event Category"}
        size="lg"
      >
        <form onSubmit={submitForm} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <Input
                label="Title *"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Drawing Competition"
                error={formErrors.title}
                autoFocus
                required
              />
            </div>
            <div>
              <Input
                label="Sort Order"
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm((f) => ({ ...f, sort_order: e.target.value }))}
                placeholder="1, 2, 3…"
                error={formErrors.sort_order}
              />
            </div>
          </div>
          <Textarea
            label="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Short description that appears on the public events page."
          />
          <Input
            label="Image URL"
            value={form.image_url}
            onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
            placeholder="https://… or /images/…"
          />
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
                "Create Category"
              )}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!delTarget}
        onClose={() => !delLoading && setDelTarget(null)}
        onConfirm={() => void confirmDelete()}
        title="Delete this event category?"
        description={
          delTarget
            ? `You are about to permanently delete "${delTarget.title}". This action cannot be undone.`
            : undefined
        }
        confirmLabel="Delete Category"
        isLoading={delLoading}
      />

      <ToastHost toast={toast} />
    </>
  );

  return <AdminSectionPageInternalContent>{content}</AdminSectionPageInternalContent>;
}

function AdminSectionPageInternalContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="w-full">{children}</div>;
}
