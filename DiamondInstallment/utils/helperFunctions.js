import { digitsEnToFa } from "@persian-tools/persian-tools";
import { convertTimestampToShamsi } from "@/utils/convertAllTimesTypeToJalali";

const MILLION = 1000000;
const BILLION = 1000000000;

// ۵۰۰۰۰۰۰۰ => «۵۰ میلیون ریال» و ۵۰۰۰۰۰۰۰۰۰ => «۵ میلیارد ریال»
export const formatCompactRial = (value) => {
  const number = Number(value) || 0;
  if (number >= BILLION) {
    return `${digitsEnToFa(String(+(number / BILLION).toFixed(2)))} میلیارد ریال`;
  }
  return `${digitsEnToFa(String(+(number / MILLION).toFixed(2)))} میلیون ریال`;
};

// تایم‌استمپ => تاریخ شمسی با ارقام فارسی (استاندارد زمان همه‌جا تایم‌استمپ هست)
export const formatTimestamp = (timestamp) =>
  timestamp ? digitsEnToFa(convertTimestampToShamsi(timestamp)) : "";

// مرحله‌ای که بک‌اند برمی‌گردونه تعیین می‌کنه کاربر به کدوم استپ بره
const STAGE_STEP = { profile: 2, conditions: 3, contract: 4 };

export const getStepByStage = (stage) => STAGE_STEP[stage] ?? 1;
