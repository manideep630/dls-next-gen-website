"use client";

import * as React from "react";
import { Award, Pencil, Trash2, Crown, HeartHandshake, FileText } from "lucide-react";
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
  type CertificateType,
  type CertificateRow,
  listCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate,
} from "@/app/admin/actions";
import { cn } from "@/lib/utils";

// Actual DB columns for certificates: id, type, issued_date, created_at, updated_at
type FormState = {
  type: CertificateType | "";
  issued_date: string;
};

const EMPTY: FormState = {
  type: "",
  issued_date: "",
};

const TYPE_OPTIONS = [
  { value: "participation", label: "Participation" },
  { value: "winner", label: "Winner" },
  { value: "appreciation", label: "Appreciation" },
];

const TYPE_STYLE: Record<string, { badge: "navy" | "gold" | "success"; icon: typeof Award; }> = {
  participation: { badge: "navy", icon: FileText },
  winner: { badge: "gold", icon: Crown },
  appreciation: { badge: "success", icon: HeartHandshake },
};

export function AdminCertificatesClient() {
  const [rows, setRows] = React.useState<CertificateRow[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState<string>("all");

  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<CertificateRow | null>(null);
  const [form, setForm] = React.useState<FormState>(EMPTY);
  const [formErrors, setFormErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [formLoading, setFormLoading] = React.useState(false);

  const [delTarget, setDelTarget] = React.useState<CertificateRow | null>(null);
  const [delLoading, setDelLoading] = React.useState(false);

  const { toast, setToast } = useToast();

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await listCertificates();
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

  const openEdit = (row: CertificateRow) => {
    setEditing(row);
    setForm({
      type: (row.type as CertificateType) ?? "",
      issued_date:
        row.issued_date ? String(row.issued_date).slice(0, 10) : "",
    });
    setFormErrors({});
    setFormOpen(true);
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.type) errs.type = "Certificate type is required.";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormLoading(true);
    const payload = {
      type: form.type,
      issued_date: form.issued_date || null,
    };
    const res = editing
      ? await updateCertificate(editing.id, payload)
      : await createCertificate(payload);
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
    const res = await deleteCertificate(delTarget.id);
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
    return rows.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      return true;
    });
  }, [rows, typeFilter]);

  const totalCount = rows?.length ?? 0;

  const content = (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-display font-bold text-navy-900">
            Certificates
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 tabular-nums">
            {totalCount} {totalCount === 1 ? "record" : "records"} · Participation, Winner &amp; Appreciation certificates
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={[
              { value: "all", label: "All Types" },
              ...TYPE_OPTIONS,
            ]}
            className="sm:w-52"
          />
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <Button type="button" onClick={openCreate} className="sm:w-auto">
            <Award size={16} className="-ml-1 mr-1.5" aria-hidden="true" />
            <span>Add Certificate</span>
          </Button>
        </div>
      </div>

      {loading ? (
        <Loading label="Loading certificates…" fullPage />
      ) : error ? (
        <ErrorState
          title="Unable to load certificates"
          description="Please try again or reload the page."
          error={error}
          retry={() => void load()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Award size={32} aria-hidden="true" />}
          title={
            rows && rows.length > 0
              ? "No matching certificates"
              : "No certificates yet"
          }
          description={
            rows && rows.length > 0
              ? "Try adjusting your filters."
              : "Create certificate records to track issued participation, winner and appreciation documents."
          }
          action={
            rows && rows.length > 0
              ? undefined
              : { label: "Add Certificate", onClick: openCreate }
          }
        />
      ) : (
        <Table>
          <TableHeader className="bg-navy-900 text-white">
            <TableRow className="hover:bg-navy-900">
              <TableHead className="text-white">Certificate Type</TableHead>
              <TableHead className="text-white">Issued Date</TableHead>
              <TableHead className="text-white">Added</TableHead>
              <TableHead className="text-white w-[140px] text-right pr-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => {
              const t = TYPE_STYLE[row.type ?? ""];
              const TypeIcon = t?.icon ?? Award;
              return (
                <TableRow key={row.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5 min-w-[180px]">
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 items-center justify-center rounded-lg",
                          (t?.badge === "navy" && "bg-navy-50 text-navy-700") ||
                          (t?.badge === "gold" && "bg-gold-50 text-gold-600") ||
                          (t?.badge === "success" && "bg-success-50 text-success-700") ||
                          "bg-gray-100 text-gray-600"
                        )}
                      >
                        <TypeIcon size={16} aria-hidden="true" />
                      </span>
                      <Badge variant={t?.badge ?? "gray"} className="w-fit uppercase tracking-wider text-[10px] font-bold">
                        {row.type || "Other"}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-500 tabular-nums">
                    {row.issued_date
                      ? formatDate(new Date(row.issued_date))
                      : "—"}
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
                        aria-label="Edit certificate"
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
                        aria-label="Delete certificate"
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only sm:ml-1 sm:text-xs">
                          Delete
                        </span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      <Modal
        isOpen={formOpen}
        onClose={() => !formLoading && setFormOpen(false)}
        title={editing ? "Edit Certificate" : "Add Certificate"}
        size="lg"
      >
        <form onSubmit={submitForm} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Select
                label="Certificate Type *"
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    type: e.target.value as CertificateType | "",
                  }))
                }
                options={TYPE_OPTIONS}
                placeholder="Select type"
                error={formErrors.type}
                required
              />
            </div>
            <div>
              <Input
                label="Issued Date"
                type="date"
                value={form.issued_date}
                onChange={(e) => setForm((f) => ({ ...f, issued_date: e.target.value }))}
              />
            </div>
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
                "Add Certificate"
              )}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!delTarget}
        onClose={() => !delLoading && setDelTarget(null)}
        onConfirm={() => void confirmDelete()}
        title="Delete this certificate record?"
        description={
          delTarget
            ? `You are about to permanently remove this ${delTarget.type ?? "certificate"} certificate record.`
            : undefined
        }
        confirmLabel="Delete Certificate"
        isLoading={delLoading}
      />

      <ToastHost toast={toast} />
    </>
  );

  return <div className="w-full">{content}</div>;
}
