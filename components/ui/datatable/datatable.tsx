"use client";

import * as React from "react";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTablePagination } from "./dataTablePagination";

import { DataTableToolbar } from "./dataTableToolbar";

import { ExportField, ExportFormat } from "./dataTableExport";

export interface DataTableProps<TData, TValue = unknown> {
  columns: ColumnDef<TData, TValue>[];
  data?: TData[];

  searchPlaceholder?: string;

  enableExport?: boolean;
  exportFormats?: ExportFormat[];
  defaultExportFormat?: ExportFormat;

  enableColumnVisibility?: boolean;

  // onExport?: (format: ExportFormat, fields: ExportField[]) => Promise<void>;
  tableName?: string;

  toolbar?: React.ReactNode;

  mobileView?: (row: TData) => React.ReactNode;

  // Server-side pagination
  manualPagination?: boolean;
  pageCount?: number;
  pagination?: PaginationState;
  onPaginationChange?: React.Dispatch<React.SetStateAction<PaginationState>>;

  // Server-side search
  manualFiltering?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;

  // Server-side sorting
  manualSorting?: boolean;
  onSortingChange?: (sorting: SortingState) => void;

  pageSize?: number;

  emptyMessage?: string;
}

export function DataTable<TData, TValue>({
  columns,
  data = [],

  searchPlaceholder = "Search...",

  enableExport = true,
  exportFormats = ["xlsx", "docx", "pdf"],
  defaultExportFormat = "xlsx",

  enableColumnVisibility = true,

  tableName,
  toolbar,

  mobileView,

  manualPagination = false,
  pageCount,
  pagination,
  onPaginationChange,

  manualFiltering = false,
  searchValue,
  onSearchChange,

  manualSorting = false,
  onSortingChange,

  pageSize = 20,

  emptyMessage = "No results found.",
}: Readonly<DataTableProps<TData, TValue>>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const [internalPagination, setInternalPagination] =
    React.useState<PaginationState>({
      pageIndex: 0,
      pageSize,
    });

  const [internalGlobalFilter, setInternalGlobalFilter] = React.useState("");

  const [columnVisibility, setColumnVisibility] = React.useState({});

  const currentPagination = pagination ?? internalPagination;

  const currentGlobalFilter = searchValue ?? internalGlobalFilter;

  const table = useReactTable({
    data,
    columns,

    pageCount: manualPagination ? pageCount : undefined,

    manualPagination,
    manualFiltering,
    manualSorting,

    state: {
      sorting,
      pagination: currentPagination,
      globalFilter: currentGlobalFilter,
      columnVisibility,
    },

    onSortingChange: (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;

      setSorting(next);
      onSortingChange?.(next);
    },

    onPaginationChange: onPaginationChange ?? setInternalPagination,

    onGlobalFilterChange: (updater) => {
      const next =
        typeof updater === "function" ? updater(currentGlobalFilter) : updater;

      if (onSearchChange) {
        onSearchChange(next);
      } else {
        setInternalGlobalFilter(next);
      }
    },

    onColumnVisibilityChange: setColumnVisibility,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: manualPagination
      ? undefined
      : getPaginationRowModel(),
  });

  const exportFields: ExportField[] = React.useMemo(
    () =>
      table
        .getAllLeafColumns()
        .filter(
          (column) =>
            !!column.columnDef.meta?.exportKey &&
            !!column.columnDef.meta?.exportLabel,
        )
        .map((column) => ({
          key: column.columnDef.meta!.exportKey!,
          label: column.columnDef.meta!.exportLabel!,
        })),
    [table, columns],
  );

  console.log("Export Fields:", exportFields);
  console.table(exportFields);

  const rows = table.getRowModel().rows;

  return (
    <div className="space-y-4">
      <DataTableToolbar
        table={table}
        searchPlaceholder={searchPlaceholder}
        enableExport={enableExport}
        defaultExportFormat={defaultExportFormat}
        enableColumnVisibility={enableColumnVisibility}
        exportFormats={exportFormats}
        exportFields={exportFields}
        tableName={tableName}
        toolbar={toolbar}
      />

      {mobileView && (
        <div className="space-y-4 md:hidden">
          {data.length > 0 ? (
            data.map((item, index) => (
              <React.Fragment key={index}>{mobileView(item)}</React.Fragment>
            ))
          ) : (
            <div className="rounded-md border p-6 text-center text-sm text-muted-foreground">
              {emptyMessage}
            </div>
          )}
        </div>
      )}

      <div className="hidden md:block rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length || 1}
                  className="h-24 text-center"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {!manualPagination && <DataTablePagination table={table} />}
    </div>
  );
}
