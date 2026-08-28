import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Mail } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

export type EnquiryRow = {
  id: string | number;
  institution: string;
  contact_person: string;
  interested_competition: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string | Date | null;
};

const statusBadgeVariant: Record<EnquiryRow["status"], "success" | "warning" | "error" | "gray"> = {
  new: "error",
  contacted: "warning",
  closed: "gray",
};

const statusLabel: Record<EnquiryRow["status"], string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

interface RecentEnquiriesProps {
  rows: EnquiryRow[];
  maxRows?: number;
}

export function RecentEnquiries({ rows, maxRows = 6 }: RecentEnquiriesProps) {
  const displayRows = rows.slice(0, maxRows);

  if (displayRows.length === 0) {
    return (
      <EmptyState
        icon={<Mail className="h-6 w-6 text-navy-700" />}
        title="No enquiries yet."
        description="Enquiries submitted through the public contact form will appear here."
        className="border-0 bg-transparent py-12"
      />
    );
  }

  return (
    <div className="overflow-hidden">
      <Table className="min-w-full">
        <TableHeader className="bg-navy-900 text-white">
          <TableRow className="hover:bg-navy-900">
            <TableHead className="text-white">Institution</TableHead>
            <TableHead className="text-white">Contact Person</TableHead>
            <TableHead className="text-white">Interested Competition</TableHead>
            <TableHead className="text-white">Status</TableHead>
            <TableHead className="text-white">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayRows.map((row) => (
            <TableRow key={String(row.id)}>
              <TableCell className="font-medium text-navy-900 max-w-xs truncate">
                {row.institution}
              </TableCell>
              <TableCell>{row.contact_person}</TableCell>
              <TableCell className="text-gray-600">
                {row.interested_competition || <span className="text-gray-400">—</span>}
              </TableCell>
              <TableCell>
                <Badge
                  variant={statusBadgeVariant[row.status] || "gray"}
                  className={cn(
                    row.status === "new" && "uppercase tracking-wider"
                  )}
                >
                  {statusLabel[row.status] || row.status}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-500 tabular-nums">
                {row.created_at
                  ? formatDate(
                      typeof row.created_at === "string"
                        ? new Date(row.created_at)
                        : row.created_at
                    )
                  : "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
