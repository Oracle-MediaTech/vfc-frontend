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

export type ExportFormat = "xlsx" | "pdf" | "docx";

export interface ExportField {
  key: string;
  label: string;
}

interface DataTableExportProps {
  fields: ExportField[];
  formats?: ExportFormat[];
  onExport: (format: ExportFormat, fields: ExportField[]) => Promise<void>;
}

const FORMAT_LABELS: Record<ExportFormat, string> = {
  xlsx: "Excel (.xlsx)",
  pdf: "PDF (.pdf)",
  docx: "Word (.docx)",
};

export function DataTableExport({
  fields,
  formats = ["xlsx"],
  onExport,
}: DataTableExportProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (format: ExportFormat) => {
    if (!fields.length) {
      toast.error("No exportable columns configured");
      return;
    }

    setIsExporting(true);

    try {
      await onExport(format, fields);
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
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Download className="h-4 w-4 mr-2" />
          )}
          Export
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {formats.map((format) => (
          <DropdownMenuItem
            key={format}
            disabled={isExporting}
            onSelect={() => handleExport(format)}
          >
            {FORMAT_LABELS[format]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
