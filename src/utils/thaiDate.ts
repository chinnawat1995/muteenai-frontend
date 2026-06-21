import { getDate, getMonth, getYear, parseISO } from "date-fns";

const THAI_MONTHS_ABBR = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
];

/** Format an ISO date as Thai short date with Buddhist-era year, e.g. "12 ส.ค. 2542". */
export function formatThaiDate(iso: string): string {
  const d = parseISO(iso);
  return `${getDate(d)} ${THAI_MONTHS_ABBR[getMonth(d)]} ${getYear(d) + 543}`;
}

/** Format a credit amount with a thousands separator and sign, e.g. "+1,000" / "−199". */
export function formatCredits(amount: number): string {
  const sign = amount > 0 ? "+" : amount < 0 ? "−" : "";
  return `${sign}${Math.abs(amount).toLocaleString("en-US")}`;
}
