import {
  postDiamondInstallmentCashLoanSendOtpApi,
  postDiamondInstallmentCashLoanVerifyOtpApi,
  postDiamondInstallmentPreBuySendOtpApi,
  postDiamondInstallmentPreBuyVerifyOtpApi,
} from "./mockServices";
import { PRODUCT_TYPE } from "./productConfig";

// فقط سرویس‌های قبل از OTP و خود OTP برای هر محصول جداست
export const OTP_SERVICES = {
  [PRODUCT_TYPE.preBuy]: {
    sendOtp: postDiamondInstallmentPreBuySendOtpApi,
    verifyOtp: postDiamondInstallmentPreBuyVerifyOtpApi,
  },
  [PRODUCT_TYPE.cashLoan]: {
    sendOtp: postDiamondInstallmentCashLoanSendOtpApi,
    verifyOtp: postDiamondInstallmentCashLoanVerifyOtpApi,
  },
};
