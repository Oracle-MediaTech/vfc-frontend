"use client";

import { Input } from "@/components/ui/input";
import { Table } from "@tanstack/react-table";

import { DataTableExport, ExportField, ExportFormat } from "./dataTableExport";

import { DataTableViewOptions } from "./dataTableViewOptions";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;

  searchPlaceholder?: string;
  enableExport?: boolean;
  enableColumnVisibility?: boolean;

  exportFormats?: ExportFormat[];

  exportFields: ExportField[];
  defaultExportFormat?: ExportFormat;

  // onExport?: (format: ExportFormat, fields: ExportField[]) => Promise<void>;
  tableName?: string;

  toolbar?: React.ReactNode;
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder = "Search...",
  enableExport = true,
  enableColumnVisibility = true,
  exportFormats = ["xlsx"],
  exportFields,
  defaultExportFormat,
  tableName,
  toolbar,
}: Readonly<DataTableToolbarProps<TData>>) {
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

        {enableExport && tableName && (
          <DataTableExport
            fields={exportFields}
            formats={exportFormats}
            defaultFormat={defaultExportFormat}
            tableName={tableName}
          />
        )}
      </div>
    </div>
  );
}
