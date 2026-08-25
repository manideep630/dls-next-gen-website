import * as React from "react";
import { cn } from "@/lib/utils";

interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

export function Table({ className, children, ...props }: TableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
      <table className={cn("table-base", className)} {...props}>
        {children}
      </table>
    </div>
  );
}

interface TableSectionProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

export function TableHeader({ className, children, ...props }: TableSectionProps) {
  return (
    <thead className={cn(className)} {...props}>
      {children}
    </thead>
  );
}

export function TableBody({ className, children, ...props }: TableSectionProps) {
  return (
    <tbody className={cn("divide-y divide-gray-100", className)} {...props}>
      {children}
    </tbody>
  );
}

interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: React.ReactNode;
}

export function TableRow({ className, children, ...props }: TableRowProps) {
  return (
    <tr
      className={cn(
        "transition-colors hover:bg-gray-50",
        className
      )}
      {...props}
    >
      {children}
    </tr>
  );
}

interface TableCellProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
}

export function TableHead({ className, children, ...props }: TableCellProps) {
  return (
    <th
      className={cn(
        "px-6 py-4 text-left text-xs font-bold text-navy-900 uppercase tracking-wider",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

interface TableDataProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
}

export function TableCell({ className, children, ...props }: TableDataProps) {
  return (
    <td
      className={cn("px-6 py-4 text-sm text-gray-700 whitespace-nowrap", className)}
      {...props}
    >
      {children}
    </td>
  );
}
