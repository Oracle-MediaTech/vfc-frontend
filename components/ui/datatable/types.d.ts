import "@tanstack/react-table";
import type { RowData } from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    exportKey?: string;
    exportLabel?: string;
    exportable?: boolean;
    exportValue?: (row: TData) => unknown;
  }
}