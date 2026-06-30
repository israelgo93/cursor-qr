import Papa from "papaparse";
import { read, utils } from "xlsx";
import type { QRType } from "@/lib/qr";

const CODE_COLUMN_HINTS = [
  "codes_promotional",
  "codes_promotinal",
  "promotional_codes",
  "promo_codes",
  "promo_code",
  "promotional_code",
  "code",
  "codes",
  "coupon",
  "coupons",
];

const CUSTOM_LINK_COLUMN_HINTS = [
  "url",
  "link",
  "redeem_url",
  "redemption_url",
  "target_url",
  "event_url",
  "code",
  "codes",
  "coupon",
  "token",
];

type CellValue = string | number | boolean | Date | null | undefined;
type SpreadsheetRow = Record<string, CellValue>;

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export async function parseCodeFile(file: File, type: QRType): Promise<string[]> {
  if (isXlsxFile(file)) {
    return parseXLSX(file, type);
  }

  return parseCSV(file, type);
}

export function parseCSV(file: File, type: QRType): Promise<string[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        try {
          const rows = result.data;
          if (!rows.length) {
            resolve([]);
            return;
          }
          const fields = result.meta.fields ?? [];
          const targetField = findTargetField(fields, type);

          const values = valuesFromRows(rows, fields, targetField, type);
          resolve(values);
        } catch (e) {
          reject(e);
        }
      },
      error: reject,
    });
  });
}

async function parseXLSX(file: File, type: QRType): Promise<string[]> {
  const buffer = await file.arrayBuffer();
  const workbook = read(buffer, { type: "array" });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) return [];

  const sheet = workbook.Sheets[sheetName];
  if (!sheet) return [];

  const rows = utils.sheet_to_json<SpreadsheetRow>(sheet, {
    defval: "",
    raw: false,
  });
  if (!rows.length) return [];

  const fields = Object.keys(rows[0] ?? {});
  const targetField = findTargetField(fields, type);

  return valuesFromRows(rows, fields, targetField, type);
}

function valuesFromRows(
  rows: SpreadsheetRow[],
  fields: string[],
  targetField: string,
  type: QRType
): string[] {
  const values = rows
    .map((row) => cellToString(row[targetField]).trim())
    .filter((value) => value.length > 0);

  if (fields.length === 1 && !isLikelyHeader(fields[0], type)) {
    return [fields[0], ...values].filter((value) => value.trim().length > 0);
  }

  return values;
}

function findTargetField(fields: string[], type: QRType): string {
  switch (type) {
    case "api_credits":
      return findField(fields, CODE_COLUMN_HINTS, "code");
    case "custom_link":
      return findField(fields, CUSTOM_LINK_COLUMN_HINTS, "url");
    default: {
      const exhaustiveType: never = type;
      return exhaustiveType;
    }
  }
}

function findField(fields: string[], hints: string[], fallbackIncludes: string): string {
  return (
    fields.find((field) =>
      hints.some((hint) => normalize(field) === normalize(hint))
    ) ??
    fields.find((field) => normalize(field).includes(fallbackIncludes)) ??
    fields.find((field) => field.trim().length > 0) ??
    ""
  );
}

function isLikelyHeader(field: string, type: QRType): boolean {
  const hints = type === "api_credits" ? CODE_COLUMN_HINTS : CUSTOM_LINK_COLUMN_HINTS;
  const fallbackIncludes = type === "api_credits" ? "code" : "url";
  const normalizedField = normalize(field);

  return (
    hints.some((hint) => normalizedField === normalize(hint)) ||
    normalizedField.includes(fallbackIncludes)
  );
}

function cellToString(value: CellValue): string {
  if (value instanceof Date) return value.toISOString();
  if (value === null || value === undefined) return "";
  return String(value);
}

function isXlsxFile(file: File): boolean {
  const normalizedName = file.name.toLowerCase();
  return (
    normalizedName.endsWith(".xlsx") ||
    file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
}
