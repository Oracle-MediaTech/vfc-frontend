"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { exportService } from "@/services/exportService";

export type ExportFormat = "xlsx" | "pdf" | "docx";

export interface ExportField {
  key: string;
  label: string;
}

interface DataTableExportProps {
  tableName: string;
  fields: ExportField[];
  formats?: ExportFormat[];
  defaultFormat?: ExportFormat;
  filters?: Record<string, unknown>;
}

const FORMAT_LABELS: Record<ExportFormat, string> = {
  xlsx: "Excel (.xlsx)",
  pdf: "PDF (.pdf)",
  docx: "Word (.docx)",
};

export function DataTableExport({
  tableName,
  fields,
  formats = ["xlsx", "pdf", "docx"],
  defaultFormat = "xlsx",
  filters,
}: Readonly<DataTableExportProps>) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (format: ExportFormat) => {
    if (!fields.length) {
      console.warn("No exportable columns configured");
      toast.error("No exportable columns configured");
      return;
    }
    console.log("Exporting: ", { tableName, fields, format, filters });

    setIsExporting(true);

    try {
      await exportService.exportTable({
        tableName,
        fields,
        format,
        filters,
      });

      toast.success(`${format.toUpperCase()} exported successfully!`);
    } catch {
      toast.error(`Failed to export ${format.toUpperCase()}`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={isExporting}>
          {isExporting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          Export
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {formats.map((format) => (
          <DropdownMenuItem
            key={format}
            disabled={isExporting}
            onSelect={() => {
              console.log("Clicked:", format);
              handleExport(format);
            }}
            // onClick={async () => {
            //   console.log("Clicked:", format);
            //   await handleExport(format);
            // }}
          >
            {FORMAT_LABELS[format]}
            {format === defaultFormat && (
              <span className="ml-2 text-xs text-muted-foreground">Dfault</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
