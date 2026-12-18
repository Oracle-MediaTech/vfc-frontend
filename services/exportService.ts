
import apiClient from "@/lib/apiClient";

export type ExportFormat = "xlsx" | "pdf" | "docx";

export interface ExportField {
  key: string;
  label: string;
}

export interface ExportTableParams {
  tableName: string;
  fields: ExportField[];
  format?: ExportFormat;
  filters?: Record<string, unknown>;
}

const triggerBlobDownload = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = filename;

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(url);
};

export const exportService = {
  exportTable: async ({
    tableName,
    fields,
    format = "xlsx",
    filters
  }: ExportTableParams): Promise<Blob> => {
    console.log("Exporting table: ", { tableName, fields, format, filters });
    const response = await apiClient.post(
      "/export",
      {
        tableName,
        fields,
        format,
      },
      {
        responseType: "blob",
      },
    );

    const dateLabel = new Date().toISOString().slice(0, 10);
    const fileName = `${tableName}_${dateLabel}.${format}`;

    triggerBlobDownload(response.data, fileName);

    return response.data;
  },
};
