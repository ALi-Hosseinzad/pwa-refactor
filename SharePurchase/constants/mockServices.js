import { contractParts, rules } from "./mockContent";

export const mockScenario = {
  onboardingSeen: false,
  initialStatus: null,
  balance: 1650000000,
  warning: "",
  registrationFailed: false,
  signatureConfirmed: true,
  contractFormat: "html",
  approvalDelay: 15000,
};

const response = async (data) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { data: { data } };
};

const plans = Array.from({ length: 10 }, (_, index) => ({
  amount: (index + 1) * 1000000000,
  cash: (index + 1) * 100000000,
  installments: (index + 1) * 900000000,
}));

const createRequest = (amount, status) => ({
  id: String(Date.now()),
  period: "دوره آذر ۱۴۰۵",
  trackingCode: "123456789",
  date: "1405/12/12",
  amount,
  status,
  approvedAmount: status === "pending" ? null : amount,
});

let request = mockScenario.initialStatus
  ? createRequest(plans[4].amount, mockScenario.initialStatus)
  : null;
let approvalTime = null;
let otpChallenge = null;
let receipt = null;

export const getSharePurchaseHomeApi = async () => {
  if (request?.status === "pending" && approvalTime && Date.now() >= approvalTime) {
    request = { ...request, status: "ready", approvedAmount: request.amount };
  }
  return response({
    onboardingSeen: mockScenario.onboardingSeen,
    maxAmount: plans[9].amount,
    maxCash: plans[9].cash,
    request,
    plans,
    rules,
    deposit: {
      number: "77400394516",
      name: "سپرده قرض الحسنه نگین امید",
      balance: mockScenario.balance,
    },
  });
};

export const postSharePurchaseOtpApi = async ({ amount }) => {
  const plan = plans.find((item) => item.amount === amount);
  if (mockScenario.warning) return response({ warning: mockScenario.warning });
  if (!plan || request) return response({ warning: "امکان ثبت درخواست جدید وجود ندارد." });
  if (mockScenario.balance < plan.cash) {
    return response({ warning: "موجودی سپرده برای پرداخت سهم نقدی کافی نیست." });
  }
  otpChallenge = { id: String(Date.now()), amount };
  return response({ challengeId: otpChallenge.id });
};

export const postSharePurchaseVerifyApi = async ({ challengeId, otp }) => {
  if (!otpChallenge || challengeId !== otpChallenge.id || !otp) {
    return response({ warning: "کد تأیید معتبر نیست." });
  }
  const submitted = createRequest(otpChallenge.amount, "pending");
  otpChallenge = null;
  if (!mockScenario.registrationFailed) {
    request = submitted;
    approvalTime = Date.now() + mockScenario.approvalDelay;
  }
  receipt = {
    ...submitted,
    success: !mockScenario.registrationFailed,
    type: "registration",
  };
  return response({ receiptId: receipt.id });
};

export const getSharePurchaseReceiptApi = async ({ receiptId }) => {
  if (!receipt || receipt.id !== receiptId) throw new Error("Receipt unavailable");
  return response(receipt);
};

const requireRequest = (requestId) => {
  if (!request || request.id !== requestId) throw new Error("Request unavailable");
};

export const getSharePurchaseContractApi = async ({ requestId }) => {
  requireRequest(requestId);
  return response({
    signed: request.status === "signed",
    content: mockScenario.contractFormat === "html"
      ? contractParts.map((part) => `<p>${part}</p>`).join("")
      : contractParts,
  });
};

export const postSharePurchaseSignatureApi = async ({ requestId }) => {
  requireRequest(requestId);
  if (!mockScenario.signatureConfirmed) {
    return response({ confirmed: false, warning: "امضای قرارداد هنوز تأیید نشده است." });
  }
  request = { ...request, status: "signed", signedAt: "1405/12/15" };
  receipt = { ...request, id: request.id + "-signed", type: "signature", success: true };
  return response({ confirmed: true, receiptId: receipt.id });
};

export const getSharePurchaseDownloadApi = async ({ requestId }) => {
  requireRequest(requestId);
  const content = contractParts.map((part) => `<p>${part}</p>`).join("");
  const file = new Blob([
    '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8">',
    '<title>قرارداد امضاشده وامید</title><body style="font:16px/2 Tahoma">',
    "<h1>قرارداد فروش سهام</h1>", content, "</body></html>",
  ], { type: "text/html" });
  return response({ url: URL.createObjectURL(file) });
};
