// دیتا و سرویس‌های ماک فلو اقساطی توکن الماس (پیش‌خرید اقساطی و تسهیلات نقدی)
// نام و ساختار تابع‌ها مثل خروجی پلاگین هست (res.data.data)؛ وقتی بک‌اند آماده شد
// ایمپورت کامپوننت‌ها از این فایل به فایل ساخته‌شده‌ی V2Model عوض میشه و این فایل حذف میشه
// همه‌ی زمان‌ها تایم‌استمپ (میلی‌ثانیه) هستن

const MOCK_DELAY = 600;
const DAY = 24 * 60 * 60 * 1000;
const MOCK_NOW = 1783846318000;

// برای تست حالت «درخواست ناتمام» true کنید
const MOCK_HAS_PENDING_REQUEST = false;

// برای تست حالت «کمبود توکن» در مرحله‌ی شرایط true کنید
const MOCK_TOKEN_SHORTAGE = false;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const mockResponse = (data) => ({ data: { data } });

const mockState = {
  profileDone: false,
  pendingRequest: MOCK_HAS_PENDING_REQUEST
    ? {
        requestId: "REQ-1",
        stage: "conditions",
        amount: 50000000,
        installmentCount: 12,
        feePercent: 22,
        deadline: MOCK_NOW + DAY,
        status: "incomplete",
      }
    : null,
};

const INSTALLMENT_COUNT = 12;
const FEE_PERCENT = 22;
const MOCK_CONTRACT_NUMBER = "P5_U7656895";

// ---------- صفحه‌ی اصلی ----------

const PLAN_STEP = 50000000;
const PLAN_COUNT = 60;

// لیست همه‌ی پلن‌ها (مرحله‌های اسلایدر)؛ به ترتیب مبلغ صعودی
// اسلایدر و فیلدهای زیرش با انتخاب هر مرحله از همین لیست پر میشن
const buildPlans = () =>
  Array.from({ length: PLAN_COUNT }, (_, index) => {
    const amount = (index + 1) * PLAN_STEP;
    const installmentAmount = Math.round((amount * 1.18) / INSTALLMENT_COUNT);
    const firstInstallmentWithFee = installmentAmount + Math.round(amount * 0.04);
    return {
      amount,
      tokenAmount: Number((amount / 15000000).toFixed(3)),
      installmentAmount,
      installmentCount: INSTALLMENT_COUNT,
      feePercent: FEE_PERCENT,
      firstInstallmentWithFee,
      totalRepayment:
        firstInstallmentWithFee + installmentAmount * (INSTALLMENT_COUNT - 1),
      firstInstallmentDate: null,
    };
  });

// ورودی: { productType } ؛ خروجی: { plans, defaultIndex, pendingRequest }
export const getDiamondInstallmentHomeApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({
    plans: buildPlans(),
    defaultIndex: 0,
    pendingRequest: mockState.pendingRequest,
  });
};

// ورودی: { productType, amount } ، خروجی: { requestId, nextStage }
// nextStage مرحله‌ی بعدی رو مشخص می‌کنه: profile | conditions | contract
export const postDiamondInstallmentCreateRequestApi = async ({ amount }) => {
  await wait(MOCK_DELAY);
  mockState.pendingRequest = {
    amount,
    requestId: "REQ-1",
    stage: mockState.profileDone ? "conditions" : "profile",
    installmentCount: INSTALLMENT_COUNT,
    feePercent: FEE_PERCENT,
    deadline: MOCK_NOW + DAY,
    status: "incomplete",
  };
  return mockResponse({
    requestId: "REQ-1",
    nextStage: mockState.pendingRequest.stage,
  });
};

// ورودی: { requestId }
export const postDiamondInstallmentCancelRequestApi = async () => {
  await wait(MOCK_DELAY);
  mockState.pendingRequest = null;
  return mockResponse({ canceled: true });
};

// ---------- اطلاعات حساب کاربری ----------

// ورودی: { firstName, lastName, fatherName, birthDate, nationalCode, gender, iban }
export const postDiamondInstallmentProfileApi = async () => {
  await wait(MOCK_DELAY);
  mockState.profileDone = true;
  if (mockState.pendingRequest) {
    mockState.pendingRequest.stage = "conditions";
  }
  return mockResponse({ nextStage: "conditions" });
};

// ---------- شرایط و قرارداد ----------

// ورودی: { requestId }
// availableTokenAmount موجودی کاربر و shortageTokenAmount مقدار کمبود هست (صفر یعنی کمبودی نیست)
export const getDiamondInstallmentConditionsApi = async () => {
  await wait(MOCK_DELAY);
  const requiredTokenAmount = 3.331;
  const availableTokenAmount = MOCK_TOKEN_SHORTAGE ? 1.2 : 5;
  return mockResponse({
    contractNumber: MOCK_CONTRACT_NUMBER,
    requiredTokenAmount,
    availableTokenAmount,
    shortageTokenAmount: Math.max(
      Number((requiredTokenAmount - availableTokenAmount).toFixed(3)),
      0,
    ),
  });
};

// ورودی: { requestId } ؛ متن قرارداد از بک‌اند میاد و خطوطی که با «ماده» شروع میشن عنوان بخش هستن
export const getDiamondInstallmentContractApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({
    text: [
      "ماده یک) طرفین قرارداد:",
      "۱.۱ - فروشنده: شرکت تدبیر اندیشان نوین افروز (سهامی خاص) به شماره ثبت ۵۱۹۴۳۵",
      "۱.۲ - خریدار: دارنده حساب معتبر در شبکه ققنوس که هویت وی بر پایه ضوابط احراز شده است.",
      "ماده دو) موضوع قرارداد:",
      "۲.۱ - این قرارداد با هدف فروش اقساطی توکن دایادایموند با مشخصات مندرج در آخرین ویرایش سپیدنامه توکن الماس منعقد می‌شود و مالکیت توکن‌ها به‌صورت تدریجی و متناسب با اقساط پرداختی به خریدار منتقل خواهد شد.",
      "۲.۲ - خریدار با امضای این قرارداد کلیه شرایط و تعهدات مندرج در آن را می‌پذیرد.",
      "ماده سه) مدت قرارداد:",
      "۳.۱ - مدت قرارداد از تاریخ امضا تا پایان پرداخت آخرین قسط است.",
      "ماده چهار) تعهدات خریدار:",
      "۴.۱ - پرداخت به‌موقع اقساط در سررسیدهای تعیین‌شده.",
      "۴.۲ - در صورت تأخیر، جریمه دیرکرد مطابق جدول شرایط محاسبه می‌شود.",
    ].join("\n"),
  });
};

// ورودی: { orderId } ؛ status مثل بقیه‌ی رسیدها (برای getOrderStatusBadge)
export const getDiamondInstallmentRequestReceiptApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({
    status: 1,
    registeredAt: MOCK_NOW,
    contractNumber: MOCK_CONTRACT_NUMBER,
    tokenAmount: 3.331,
    amount: 50000000,
  });
};

// ---------- تاریخچه و جزئیات ----------

const MOCK_STATUS = {
  overdue: { settled: false },
  unsettled: { settled: false },
  settled: { settled: true },
};

const MOCK_STATUS_KEYS = ["overdue", "unsettled", "settled"];

const MOCK_CONTRACTS = Array.from({ length: 25 }, (_, index) => {
  const status = MOCK_STATUS_KEYS[index % 3];
  return {
    status,
    contractId: String(index + 1),
    contractNumber: `P5_U76${String(10000 + index * 37).slice(0, 5)}`,
    amount: (index + 1) * 50000000,
    installmentNumber: (index % 12) + 1,
    installmentCount: INSTALLMENT_COUNT,
    nextInstallmentAmount: 4916660 + index * 1000,
    nextInstallmentId: `${index + 1}-${(index % 12) + 1}`,
    dateType: status === "overdue" ? "overdue" : "due",
    date: MOCK_NOW + (index - 5) * DAY,
    canPay: !MOCK_STATUS[status].settled,
  };
});

// ورودی: { pageNumber, pageSize, status } ؛ status: all | settled | unsettled
// خروجی: { data, nextPage }
export const getDiamondInstallmentHistoryApi = async ({
  pageNumber = 1,
  pageSize = 10,
  status = "all",
} = {}) => {
  await wait(MOCK_DELAY);
  const filtered = MOCK_CONTRACTS.filter((item) => {
    if (status === "settled") {
      return item.status === "settled";
    }
    if (status === "unsettled") {
      return item.status !== "settled";
    }
    return true;
  });
  const start = (pageNumber - 1) * pageSize;
  return {
    data: filtered.slice(start, start + pageSize),
    nextPage: start + pageSize < filtered.length ? pageNumber + 1 : null,
  };
};

// ورودی: { contractId }
export const getDiamondInstallmentDetailApi = async ({ contractId }) => {
  await wait(MOCK_DELAY);
  const contract = MOCK_CONTRACTS.find((item) => item.contractId === contractId);
  return mockResponse({
    contractNumber: contract?.contractNumber ?? MOCK_CONTRACT_NUMBER,
    status: contract?.status ?? "overdue",
    installmentCount: INSTALLMENT_COUNT,
    paidInstallments: 1,
    paidPercent: 10,
    feePercent: FEE_PERCENT,
    penaltyPercent: 1,
    loanAmount: 150000000,
    unpaidDebt: 66000000,
  });
};

// ورودی: { contractId, status } ؛ status: all | paid | unpaid
// فقط قسط سررسید (اولین قسط پرداخت‌نشده) isPayable=true داره
export const getDiamondInstallmentListApi = async ({ status = "all" } = {}) => {
  await wait(MOCK_DELAY);
  const items = Array.from({ length: INSTALLMENT_COUNT }, (_, index) => {
    const paid = index === 0;
    return {
      installmentId: `INS-${index + 1}`,
      installmentNumber: index + 1,
      status: paid ? "paid" : "unpaid",
      isPayable: index === 1,
      amount: 6916660,
      dueDate: MOCK_NOW + (index - 2) * 30 * DAY,
      paidAmount: paid ? 6916660 : 0,
      penaltyAmount: 0,
    };
  });
  return mockResponse(
    items.filter((item) => status === "all" || item.status === status),
  );
};

// ---------- پرداخت قسط ----------

// ورودی: { installmentId } ؛ methods لیست کلید روش‌های پرداخت هست (gateway | token) و عنوان‌ها سمت فرانته
export const getDiamondInstallmentPayInfoApi = async ({ installmentId }) => {
  await wait(MOCK_DELAY);
  return mockResponse({
    installmentId,
    amount: 4916660,
    contractNumber: "P5_U7642186",
    installmentNumber: 2,
    payableTokenAmount: 0.416,
    methods: ["gateway", "token"],
  });
};

// ورودی: { installmentId, method } ؛ خروجی: { orderId, requiresGateway }
export const postDiamondInstallmentPayApi = async ({ method }) => {
  await wait(MOCK_DELAY);
  return mockResponse({
    orderId: `PAY-${method}`,
    requiresGateway: method === "gateway",
  });
};

// ورودی: { orderId }
export const getDiamondInstallmentPayReceiptApi = async ({ orderId }) => {
  await wait(MOCK_DELAY);
  const isToken = String(orderId).endsWith("token");
  return mockResponse({
    status: 1,
    amount: 4916660,
    installmentNumber: 2,
    contractNumber: "P5_U7642186",
    referenceNumber: "98123547896542",
    paymentMethod: isToken ? "token" : "gateway",
    tokenAmount: isToken ? 0.461 : null,
    createdAt: MOCK_NOW,
  });
};

// ---------- OTP (جدا برای هر محصول) ----------

// ورودی: { requestId }
export const postDiamondInstallmentPreBuySendOtpApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({ sent: true });
};

// ورودی: { requestId, otp } ؛ خروجی: { orderId }
export const postDiamondInstallmentPreBuyVerifyOtpApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({ orderId: "ORDER-1001" });
};

// ورودی: { requestId }
export const postDiamondInstallmentCashLoanSendOtpApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({ sent: true });
};

// ورودی: { requestId, otp } ؛ خروجی: { orderId }
export const postDiamondInstallmentCashLoanVerifyOtpApi = async () => {
  await wait(MOCK_DELAY);
  return mockResponse({ orderId: "ORDER-2001" });
};
