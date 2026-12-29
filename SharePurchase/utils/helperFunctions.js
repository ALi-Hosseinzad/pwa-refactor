import { addCommas, digitsEnToFa } from "@persian-tools/persian-tools";

export const persian = (value) => digitsEnToFa(String(value ?? ""));
export const formatAmount = (amount) => persian(addCommas(String(amount)));
export const price = (amount) => formatAmount(amount) + " ریال";

export const statusLabels = {
  pending: "در انتظار تأیید",
  ready: "آماده امضای قرارداد",
  signed: "امضا شده",
};
