import { addCommas, digitsEnToFa } from "@persian-tools/persian-tools";

export const persian = (value) => digitsEnToFa(String(value ?? ""));
export const price = (amount) => persian(addCommas(String(amount))) + " ریال";

export const statusLabels = {
  pending: "در انتظار تأیید",
  ready: "آماده امضای قرارداد",
  signed: "امضا شده",
};
