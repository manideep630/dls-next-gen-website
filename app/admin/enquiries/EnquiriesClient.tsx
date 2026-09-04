"use client";

import * as React from "react";
import {
  Mail,
  Trash2,
  Eye,
  Phone,
  MapPin,
  Building2,
  User,
  MessageSquare,
  CalendarDays,
  Tag,
  X,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import {
  useToast,
  ToastHost,
  ConfirmDialog,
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
  type EnquiryRow,
  type EnquiryStatus,
  listEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "@/app/admin/actions";
import { cn } from "@/lib/utils";

type RowId = string | number;

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

const STATUS_BADGE: Record<string, "error" | "warning" | "gray" | "success"> = {
  new: "error",
  contacted: "warning",
  closed: "gray",
};

const STATUS_DOT: Record<string, string> = {
  new: "bg-error-500",
  contacted: "bg-warning-500",
  closed: "bg-gray-400",
};

const COMPETITION_LABELS: Record<string, string> = {
  drawing: "Drawing Competition",
  debate: "Debate Competition",
  quiz: "Quiz Competition",
  essay: "Essay Competition",
  elocution: "Elocution",
  sports: "Sports",
  cultural: "Cultural Activities",
  other: "Other Competitions",
  guidance: "Not Sure / Need Guidance",
};

function compLabel(val: string | null | undefined) {
  if (!val) return "—";
  return COMPETITION_LABELS[val] ?? val;
}

export function AdminEnquiriesClient() {
  const [rows, setRows] = React.useState<EnquiryRow[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");

  const [viewId, setViewId] = React.useState<RowId | null>(null);
  const [viewOpen, setViewOpen] = React.useState(false);

  const [updatingId, setUpdatingId] = React.useState<RowId | null>(null);

  const [delTarget, setDelTarget] = React.useState<EnquiryRow | null>(null);
  const [delLoading, setDelLoading] = React.useState(false);

  const { toast, setToast } = useToast();

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await listEnquiries();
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

  const viewEnquiry = (row: EnquiryRow) => {
    setViewId(String(row.id));
    setViewOpen(true);
  };

  const closeView = () => {
    setViewOpen(false);
    setTimeout(() => setViewId(null), 200);
  };

  const current = React.useMemo(() => {
    if (!viewId || !rows) return null;
    return rows.find((r) => String(r.id) === String(viewId)) ?? null;
  }, [viewId, rows]);

  const changeStatus = async (row: EnquiryRow, next: EnquiryStatus | string) => {
    setUpdatingId(String(row.id));
    const res = await updateEnquiryStatus(String(row.id), next);
    setUpdatingId(null);
    if (res.ok) {
      setToast({ kind: "success", message: res.message || "Status updated." });
      await load();
    } else {
      setToast({ kind: "error", message: res.error });
    }
  };

  const confirmDelete = async () => {
    if (!delTarget) return;
    setDelLoading(true);
    const res = await deleteEnquiry(String(delTarget.id));
    setDelLoading(false);
    if (res.ok) {
      setToast({ kind: "success", message: res.message || "Deleted." });
      setDelTarget(null);
      if (viewId && String(viewId) === String(delTarget.id)) {
        closeView();
      }
      await load();
    } else {
      setToast({ kind: "error", message: res.error });
    }
  };

  const filtered = React.useMemo(() => {
    if (!rows) return [];
    const q = filter.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        (r.institution_name ?? "").toLowerCase().includes(q) ||
        (r.contact_person ?? "").toLowerCase().includes(q) ||
        (r.phone ?? "").toLowerCase().includes(q) ||
        (r.email ?? "").toLowerCase().includes(q) ||
        (r.location ?? "").toLowerCase().includes(q) ||
        compLabel(r.interested_competition).toLowerCase().includes(q) ||
        (r.message ?? "").toLowerCase().includes(q)
      );
    });
  }, [rows, filter, statusFilter]);

  const totalCount = rows?.length ?? 0;
  const newCount = rows?.filter((r) => r.status === "new").length ?? 0;

  const QuickStatus = ({ row }: { row: EnquiryRow }) => {
    const current = (row.status as EnquiryStatus) ?? "new";
    const busy = updatingId === String(row.id);
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge
          variant={STATUS_BADGE[current] ?? "gray"}
          className={cn(
            "uppercase tracking-wider text-[10px] font-bold flex items-center gap-1.5"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              STATUS_DOT[current] ?? "bg-gray-400"
            )}
            aria-hidden="true"
          />
          {current ? current.charAt(0).toUpperCase() + current.slice(1) : "New"}
        </Badge>
        {busy && <Spinner size="sm" />}
        {!busy && current !== "contacted" && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => changeStatus(row, "contacted")}
            className={cn(
              "h-6 px-2 text-[10px] uppercase tracking-wider text-warning-700 hover:bg-warning-50"
            )}
            disabled={!!updatingId}
          >
            <Clock size={11} aria-hidden="true" />
            <span className="ml-1">Mark Contacted</span>
          </Button>
        )}
        {!busy && current !== "closed" && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => changeStatus(row, "closed")}
            className={cn(
              "h-6 px-2 text-[10px] uppercase tracking-wider text-success-700 hover:bg-success-50"
            )}
            disabled={!!updatingId}
          >
            <CheckCircle2 size={11} aria-hidden="true" />
            <span className="ml-1">Close</span>
          </Button>
        )}
      </div>
    );
  };

  const content = (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-display font-bold text-navy-900">
            Submitted Enquiries
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 tabular-nums">
            {totalCount} total
            {newCount > 0 && (
              <>
                {" "}·{" "}
                <span className="text-error-600 font-semibold">
                  {newCount} new
                </span>
              </>
            )}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: "all", label: "All Statuses" },
              ...STATUS_OPTIONS,
            ]}
            className="sm:w-44"
          />
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search institution, person, message…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <Loading label="Loading enquiries…" fullPage />
      ) : error ? (
        <ErrorState
          title="Unable to load enquiries"
          description="Please try again or reload the page."
          error={error}
          retry={() => void load()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Mail size={32} aria-hidden="true" />}
          title={
            rows && rows.length > 0
              ? "No matching enquiries"
              : "No enquiries yet"
          }
          description={
            rows && rows.length > 0
              ? "Try adjusting your filters."
              : "Enquiries submitted through the public contact form will appear here."
          }
        />
      ) : (
        <Table>
          <TableHeader className="bg-navy-900 text-white">
            <TableRow className="hover:bg-navy-900">
              <TableHead className="text-white">Institution</TableHead>
              <TableHead className="text-white">Contact Person</TableHead>
              <TableHead className="text-white">Interested In</TableHead>
              <TableHead className="text-white w-[220px]">Status</TableHead>
              <TableHead className="text-white">Received</TableHead>
              <TableHead className="text-white w-[120px] text-right pr-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => (
              <TableRow
                key={String(row.id)}
                className={cn(row.status === "new" && "bg-gold-50/30")}
              >
                <TableCell className="font-semibold text-navy-900 max-w-xs truncate">
                  <div className="flex items-center gap-2">
                    {row.status === "new" && (
                      <span
                        className="h-2 w-2 rounded-full bg-error-500 flex-shrink-0 shadow-sm shadow-error-200 animate-pulse"
                        aria-hidden="true"
                      />
                    )}
                    <span>{row.institution_name || "—"}</span>
                  </div>
                </TableCell>
                <TableCell className="max-w-xs truncate text-gray-600">
                  {row.contact_person || "—"}
                </TableCell>
                <TableCell className="text-gray-600">
                  {compLabel(row.interested_competition)}
                </TableCell>
                <TableCell>
                  <QuickStatus row={row} />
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
                      onClick={() => viewEnquiry(row)}
                      className={cn(
                        "text-navy-700 hover:text-navy-900 hover:bg-navy-50"
                      )}
                      aria-label="View enquiry"
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only sm:ml-1 sm:text-xs">
                        View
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
                      aria-label="Delete enquiry"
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
        isOpen={viewOpen && !!current}
        onClose={closeView}
        size="lg"
        title="Enquiry Details"
      >
        {current && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex flex-col gap-1">
                <Badge
                  variant={STATUS_BADGE[current.status ?? ""] ?? "gray"}
                  className={cn(
                    "w-fit uppercase tracking-wider text-[10px] font-bold flex items-center gap-1.5"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      STATUS_DOT[current.status ?? ""] ?? "bg-gray-400"
                    )}
                    aria-hidden="true"
                  />
                  {(current.status ?? "new").charAt(0).toUpperCase() +
                    (current.status ?? "new").slice(1)}
                </Badge>
                <p className="text-[11px] font-medium text-gray-500 tabular-nums mt-1">
                  Reference ID: {String(current.id).slice(0, 8).toUpperCase()}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.filter((o) => o.value !== current.status).map(
                  (o) => (
                    <Button
                      key={o.value}
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={updatingId === String(current.id)}
                      onClick={() =>
                        void changeStatus(current, o.value as EnquiryStatus)
                      }
                    >
                      Mark {o.label}
                    </Button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  <Building2 size={12} aria-hidden="true" />
                  Institution
                </div>
                <p className="font-semibold text-navy-900">
                  {current.institution_name || "—"}
                </p>
                {current.location && (
                  <p className="text-xs text-gray-600 mt-1 flex items-center gap-1.5">
                    <MapPin size={11} aria-hidden="true" />
                    {current.location}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  <User size={12} aria-hidden="true" />
                  Contact Person
                </div>
                <p className="font-semibold text-navy-900">
                  {current.contact_person || "—"}
                </p>
                <div className="flex flex-col gap-0.5 mt-1 text-xs text-gray-600">
                  {current.phone && (
                    <a
                      href={`tel:${current.phone}`}
                      className="flex items-center gap-1.5 hover:text-navy-800"
                    >
                      <Phone size={11} aria-hidden="true" />
                      {current.phone}
                    </a>
                  )}
                  {current.email && (
                    <a
                      href={`mailto:${current.email}`}
                      className="flex items-center gap-1.5 hover:text-navy-800 truncate"
                    >
                      <Mail size={11} aria-hidden="true" />
                      <span className="truncate">{current.email}</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  <Tag size={12} aria-hidden="true" />
                  Interested In
                </div>
                <p className="font-semibold text-navy-900">
                  {compLabel(current.interested_competition)}
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600 mb-2">
                  <CalendarDays size={12} aria-hidden="true" />
                  Received
                </div>
                <p className="font-semibold text-navy-900">
                  {current.created_at
                    ? formatDate(new Date(current.created_at))
                    : "—"}
                </p>
                {current.created_at && (
                  <p className="text-xs text-gray-500 mt-1 tabular-nums">
                    {new Date(current.created_at).toLocaleTimeString()}
                  </p>
                )}
              </div>
            </div>

            {current.message && (
              <div className="rounded-xl border border-navy-100 bg-navy-50/60 p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-navy-700 mb-2">
                  <MessageSquare size={12} aria-hidden="true" />
                  Message
                </div>
                <p className="text-sm text-navy-900 leading-relaxed whitespace-pre-wrap break-words">
                  {current.message}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:justify-between gap-3 pt-2 border-t border-gray-100">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setDelTarget(current)}
                className={cn(
                  "text-error-700 hover:text-error-700 hover:bg-error-50 sm:w-auto"
                )}
              >
                <Trash2 size={14} aria-hidden="true" />
                <span className="ml-1.5">Delete Enquiry</span>
              </Button>
              <div className="flex gap-3 justify-end">
                {current.status !== "new" && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={updatingId === String(current.id)}
                    onClick={() =>
                      void changeStatus(current, "new" as EnquiryStatus)
                    }
                  >
                    Reopen as New
                  </Button>
                )}
                <Button type="button" variant="primary" size="sm" onClick={closeView}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!delTarget}
        onClose={() => !delLoading && setDelTarget(null)}
        onConfirm={() => void confirmDelete()}
        title="Delete this enquiry?"
        description={
          delTarget
            ? `You are about to permanently remove the enquiry from "${
                delTarget.institution_name ?? "N/A"
              }". This action cannot be undone.`
            : undefined
        }
        confirmLabel="Delete Enquiry"
        isLoading={delLoading}
      />

      <ToastHost toast={toast} />
    </>
  );

  return <div className="w-full">{content}</div>;
}
