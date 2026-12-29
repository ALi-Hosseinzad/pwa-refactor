// تمام متن‌های فارسی فلو اقساطی اینجاست؛ بک‌اند فقط مقدار برمی‌گردونه (کلید وضعیت، عدد، تایم‌استمپ)
// دو محصول از یک فلو مشترک استفاده می‌کنن و فقط متن‌هاشون فرق داره

export const PRODUCT_TYPE = {
  preBuy: "preBuy",
  cashLoan: "cashLoan",
};

// مسیر توکن الماس برای خرید توکن در حالت کمبود موجودی
// TODO: مسیر واقعی روت توکن الماس رو جایگزین کنید
export const DIAMOND_TOKEN_ROUTE = "/diamond-token";

export const REQUEST_STATUS_TITLES = {
  incomplete: "تکمیل‌نشده",
};

export const CONTRACT_STATUS_TITLES = {
  overdue: "سررسید شده",
  unsettled: "تسویه نشده",
  settled: "تسویه شده",
};

export const INSTALLMENT_STATUS_TITLES = {
  paid: "پرداخت شده",
  unpaid: "پرداخت نشده",
};

export const DATE_TITLES = {
  overdue: "تاریخ سررسید",
  due: "مهلت پرداخت",
};

export const PAYMENT_METHOD_TITLES = {
  gateway: "درگاه پرداخت",
  token: "پرداخت توکنی",
};

const COMMON = {
  newTab: "درخواست جدید",
  historyTab: "تاریخچه درخواست‌ها",
  installmentCountLabel: "تعداد اقساط",
  installmentUnit: "قسط",
  feeLabel: "کارمزد",
  installmentAmountLabel: "مبلغ هر قسط",
  firstInstallmentLabel: "قسط اول + کارمزد",
  totalRepaymentLabel: "جمع کل بازپرداخت",
  firstInstallmentDateLabel: "تاریخ اولین قسط",
  termsTitle: "شرایط وام",
  rialUnit: "ریال",
  tokenUnit: "واحد",
  canceledNotice: "درخواست قبلی لغو گردید و می‌توانید درخواست جدید ثبت نمایید.",
  pendingPageTitle: "یک درخواست تکمیل نشده دارید.",
  continueRequest: "ادامه درخواست",
  cancelRequest: "لغو درخواست",
  cancelConfirmPrimary: "انصراف",
  cancelConfirmSecondary: "لغو میکنم",
  pendingDeadlineLabel: "مهلت تکمیل",
  pendingFeeLabel: "نرخ کارمزد",
  profileHeader: "اطلاعات حساب کاربری",
  conditionsContractLabel: "شماره قرارداد",
  conditionsDescription:
    "کاربر گرامی پیش از ادامه موارد زیر را به دقت مطالعه فرمایید:",
  conditionsTitle: "شرایط و موجودی توکن",
  conditionsTitleShortage: "کمبود موجودی توکن",
  conditionsAvailableLabel: "موجودی توکن",
  conditionsConfirm: "تأیید شرایط",
  conditionsConfirmShortage: "تأیید شرایط و خرید توکن",
  shortageNotice:
    "موجودی توکن شما برای ثبت این درخواست کافی نیست. با تأیید شرایط، به صفحه‌ی خرید توکن منتقل می‌شوید و پس از خرید به همین مرحله برمی‌گردید.",
  conditionsItems: [
    {
      title: "کارمزد و عدم استرداد آن",
      text: "۴٪ از کل کارمزد بسته در قسط اول دریافت می‌شود. لازم به توضیح است که کارمزدهای دریافتی به ویژه ۴٪ کارمزد اولیه، در صورت انصراف به هر دلیل قابل عودت نیست.",
    },
    {
      title: "مسدودی توکن‌ها",
      text: "پس از تایید و امضای قرارداد اقساط تا پایان اقساط توکن‌های شما مسدود می‌شود و قابل برداشت یا وثیقه‌گذاری مجدد نیست.",
    },
    {
      title: "فعال‌سازی قرارداد",
      text: "فعال‌سازی قرارداد با اتصال به درگاه بانکی و پرداخت اولین قسط انجام می‌شود.",
    },
    {
      title: "پذیرش مفاد قرارداد",
      text: "ثبت پذیرفتن در قرارداد به منزله امضای شما و تایید و پذیرفتن کلیه مفاد قرارداد و شرایط و قوانین سایت می‌باشد.",
    },
    {
      title: "مهلت فعال‌سازی قرارداد",
      text: "پس از مشاهده و امضا قرارداد ۳۰ دقیقه فرصت دارید تا قرارداد را فعال کنید.",
    },
  ],
  contractWarning:
    "پس از امضا، برای پرداخت قسط اول و فعال‌سازی قرارداد ۳۰ دقیقه فرصت دارید.",
  contractAccept: "قرارداد را مطالعه کرده‌ام و موافقم.",
  contractSign: "تأیید و امضای قرارداد",
  detailsTitle: "جزئیات",
  detailsContractLabel: "شماره قرارداد",
  detailsInstallmentCount: "تعداد اقساط",
  detailsPaidPercent: "درصد پرداخت",
  detailsLoanType: "نوع تسهیلات",
  detailsCollateral: "وثیقه",
  detailsPenalty: "جریمه دیرکرد",
  detailsLoanAmount: "مبلغ تسهیلات",
  detailsUnpaidDebt: "جمع بدهی پرداخت نشده",
  installmentListTitle: "لیست اقساط",
  installmentStatusLabel: "وضعیت",
  installmentDueDate: "تاریخ سررسید",
  installmentPaidAmount: "مبلغ پرداخت شده",
  installmentPenalty: "مبلغ جریمه",
  installmentTitle: "قسط",
  payTitle: "پرداخت قسط",
  payableAmountLabel: "مبلغ قابل پرداخت",
  payContractLabel: "شماره قرارداد",
  payInstallmentNumber: "شماره قسط",
  payTokenAmount: "قسط قابل پرداخت با توکن",
  payConfirm: "تأیید و پرداخت",
  payBack: "بازگشت",
  receiptTitle: "گزارش تراکنش",
  receiptSuccessTitle: "عملیات موفق",
  receiptFailTitle: "عملیات ناموفق",
  receiptRequestSuccess: "درخواست شما با موفقیت ثبت شد.",
  receiptRequestType: "نوع درخواست",
  receiptDate: "تاریخ و ساعت",
  receiptContract: "شماره قرارداد",
  receiptDescription: "شرح",
  receiptAssetName: "نام دارایی",
  receiptPaymentMethod: "روش پرداخت",
  receiptTrackingCode: "شماره پیگیری",
  receiptPaidTokens: "تعداد توکن پرداخت شده",
  receiptPaySuccess: "پرداخت قسط با موفقیت انجام شد",
  receiptPayFail: "پرداخت قسط ناموفق بود",
  assetName: "توکن الماس امید",
  collateral: "دایادایموند",
};

const PRE_BUY = {
  title: "پیش‌خرید اقساطی",
  sliderTitle: "انتخاب مبلغ پیش‌خرید",
  amountLabel: "مبلغ پیش‌خرید",
  sliderCaption: "مبلغ",
  tokenLabel: "تعداد توکن",
  firstInstallmentDateValue: "زمان عقد قرارداد",
  submitTitle: "ثبت درخواست پیش‌خرید اقساطی",
  submitNewTitle: "درخواست پیش‌خرید اقساطی جدید",
  pendingTitle: "درخواست پیش‌خرید",
  pendingAmountLabel: "مبلغ پیش‌خرید",
  cancelConfirmText: "آیا از لغو درخواست پیش‌خرید اقساطی اطمینان دارید؟",
  profileSheetText:
    "برای ادامه فرایند پیش‌خرید اقساطی، لازم است اطلاعات حساب کاربری شما کامل باشد.\nپس از تکمیل، می‌توانید فرایند پیش‌خرید را ادامه دهید.",
  conditionsTokenLabel: "تعداد توکن در حال پیش‌خرید",
  contractBannerTitle:
    "قرارداد پیش خرید اقساطی توکن الماس دایادایموند (اجاره به شرط تملیک)",
  loanType: "پیش‌فروش اقساطی",
  requestType: "پیش‌خرید اقساطی",
  receiptTokenLabel: "تعداد توکن پیش‌خرید شده",
  receiptAmountLabel: "مبلغ پیش‌خرید",
  receiptRequestMessage: "درخواست پیش‌خرید شما تکمیل شد.",
  receiptRequestDescription:
    "توکن‌ها مطابق قرارداد برای شما رزرو شد. برای مشاهده جزئیات و اقساط به تاریخچه درخواست‌ها مراجعه نمایید.",
};

const CASH_LOAN = {
  title: "تسهیلات نقدی",
  sliderTitle: "انتخاب مبلغ تسهیلات نقدی",
  amountLabel: "مبلغ تسهیلات",
  sliderCaption: "مبلغ",
  tokenLabel: "توکن مورد نیاز جهت وثیقه",
  firstInstallmentDateValue: "۱ ماه بعد",
  submitTitle: "ثبت درخواست تسهیلات نقدی",
  submitNewTitle: "درخواست تسهیلات نقدی جدید",
  pendingTitle: "درخواست تسهیلات نقدی",
  pendingAmountLabel: "مبلغ تسهیلات",
  cancelConfirmText: "آیا از لغو درخواست تسهیلات نقدی اطمینان دارید؟",
  profileSheetText:
    "برای ادامه فرایند تسهیلات نقدی، لازم است اطلاعات حساب کاربری شما کامل باشد.\nپس از تکمیل، می‌توانید فرایند را ادامه دهید.",
  conditionsTokenLabel: "تعداد توکن مورد نیاز جهت وثیقه",
  contractBannerTitle:
    "قرارداد تسهیلات نقدی با وثیقه توکن الماس دایادایموند",
  loanType: "تسهیلات نقدی",
  requestType: "تسهیلات نقدی",
  receiptTokenLabel: "تعداد توکن وثیقه",
  receiptAmountLabel: "مبلغ تسهیلات",
  receiptRequestMessage: "درخواست تسهیلات نقدی شما تکمیل شد.",
  receiptRequestDescription:
    "مبلغ تسهیلات به حساب شما واریز و توکن‌های وثیقه مسدود شد. برای مشاهده جزئیات و اقساط به تاریخچه درخواست‌ها مراجعه نمایید.",
};

export const PRODUCT_CONFIG = {
  [PRODUCT_TYPE.preBuy]: { ...COMMON, ...PRE_BUY },
  [PRODUCT_TYPE.cashLoan]: { ...COMMON, ...CASH_LOAN },
};
