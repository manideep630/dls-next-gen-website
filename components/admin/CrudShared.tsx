"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, AlertTriangle, Check } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loading } from "@/components/ui/Loading";
import { ErrorState } from "@/components/ui/ErrorState";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Loading";

type ToastKind = "success" | "error";
type ToastState = { kind: ToastKind; message: string } | null;

export function useToast() {
  const [toast, setToast] = React.useState<ToastState>(null);

  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  return { toast, setToast };
}

export function ToastHost({ toast }: { toast: ToastState }) {
  if (!toast) return null;
  const isSuccess = toast.kind === "success";
  return (
    <div className="fixed top-4 right-4 z-[60] w-full max-w-sm animate-slide-up">
      <div
        className={cn(
          "flex items-start gap-3 px-4 py-3 rounded-xl shadow-xl border",
          isSuccess
            ? "bg-success-50 border-success-200 text-success-900"
            : "bg-error-50 border-error-200 text-error-900"
        )}
        role="status"
      >
        <div
          className={cn(
            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
            isSuccess ? "bg-success-100 text-success-700" : "bg-error-100 text-error-700"
          )}
        >
          {isSuccess ? <Check size={16} /> : <AlertTriangle size={16} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold leading-tight">
            {isSuccess ? "Success" : "Error"}
          </p>
          <p className="text-xs mt-0.5 leading-snug break-words">
            {toast.message}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description,
  confirmLabel = "Delete",
  isLoading,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  isLoading?: boolean;
}) {
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    if (!isOpen) setBusy(false);
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      {description && (
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          {description}
        </p>
      )}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={busy || isLoading}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={async () => {
            setBusy(true);
            try {
              await onConfirm();
            } finally {
              setBusy(false);
            }
          }}
          disabled={busy || isLoading}
          className="bg-error-600 hover:bg-error-500"
        >
          {busy || isLoading ? (
            <>
              <Spinner size="sm" />
              <span className="ml-2">Please wait…</span>
            </>
          ) : (
            confirmLabel
          )}
        </Button>
      </div>
    </Modal>
  );
}

export function PageToolbar({
  title,
  createLabel = "Create",
  onCreate,
  total,
  filter,
  onFilterChange,
  filterPlaceholder = "Search…",
}: {
  title: string;
  createLabel?: string;
  onCreate: () => void;
  total?: number;
  filter?: string;
  onFilterChange?: (v: string) => void;
  filterPlaceholder?: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 className="text-lg font-display font-bold text-navy-900">
          {title}
        </h2>
        {typeof total === "number" && (
          <p className="mt-0.5 text-xs text-gray-500 tabular-nums">
            {total} {total === 1 ? "record" : "records"}
          </p>
        )}
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
        {onFilterChange !== undefined && (
          <div className="w-full sm:w-72">
            <Input
              placeholder={filterPlaceholder}
              value={filter ?? ""}
              onChange={(e) => onFilterChange(e.target.value)}
            />
          </div>
        )}
        <Button type="button" onClick={onCreate} className="sm:w-auto">
          <Plus size={16} className="-ml-1 mr-1.5" aria-hidden="true" />
          <span>{createLabel}</span>
        </Button>
      </div>
    </div>
  );
}

export {
  Plus,
  Pencil,
  Trash2,
  Button,
  Input,
  Textarea,
  Select,
  Modal,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  EmptyState,
  Loading,
  ErrorState,
  Badge,
  Spinner,
  formatDate,
};
