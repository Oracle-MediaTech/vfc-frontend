"use client";

import { Input } from "@/components/ui/input";
import { Table } from "@tanstack/react-table";

import { DataTableExport, ExportField, ExportFormat } from "./datatableexport";

import { DataTableViewOptions } from "./datatableviewoptions";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;

  searchPlaceholder?: string;
  enableExport?: boolean;
  enableColumnVisibility?: boolean;

  exportFormats?: ExportFormat[];

  exportFields: ExportField[];

  onExport?: (format: ExportFormat, fields: ExportField[]) => Promise<void>;

  toolbar?: React.ReactNode;
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder = "Search...",
  enableExport = false,
  enableColumnVisibility = false,
  exportFormats = ["xlsx"],
  exportFields,
  onExport,
  toolbar,
}: DataTableToolbarProps<TData>) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Input
        placeholder={searchPlaceholder}
        value={table.getState().globalFilter ?? ""}
        onChange={(event) => table.setGlobalFilter(event.target.value)}
        className="max-w-sm"
      />

      <div className="flex flex-wrap items-center gap-2">
        {toolbar}

        {enableColumnVisibility && <DataTableViewOptions table={table} />}

        {enableExport && onExport && (
          <DataTableExport
            fields={exportFields}
            formats={exportFormats}
            onExport={onExport}
          />
        )}
      </div>
    </div>
  );
}
