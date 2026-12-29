import getDesignTokens from "@/Theme/theme";

// رنگ‌هایی که در pallet پروژه نیستن (از فیگما)
const figmaColors = {
  ink: "#002341",
  blue50: "#E6EAED",
  blue600: "#3A556C",
  blue800: "#092A47",
  neutral50: "#F8F8F8",
  neutral100: "#E3E3E4",
  neutral400: "#B5B5B5",
  neutral700: "#565656",
  neutral900: "#000000",
  successText: "#0A6B3B",
  successSurface: "#CEFFE3",
  successBg: "#E6FFF7",
  failText: "#A30000",
  failBg: "#FFECEC",
  warningBg: "#FFF4CC",
  warningText: "#7A5B00",
  warningIcon: "#E0A800",
  infoBg: "#E7F3FF",
  infoText: "#0564AA",
};

const BADGE_TONES = {
  danger: { color: "#7A5B00", backgroundColor: "#FFF4CC" },
  success: { color: "#0A6B3B", backgroundColor: "#CEFFE3" },
  info: { color: "#0564AA", backgroundColor: "#E7F3FF" },
  neutral: { color: "#565656", backgroundColor: "#E3E3E4" },
};

const DiamondInstallmentStyle = () => {
  const { pallet } = getDesignTokens();

  const text = (size, lineHeight, weight, color) => ({
    fontSize: size,
    lineHeight,
    fontWeight: weight,
    color,
  });

  const classes = {
    container: {
      display: "flex",
      flexDirection: "column",
      height: "calc(100dvh - 70px)",
    },
    fixedContent: {
      flex: 1,
      gap: "12px",
      minHeight: 0,
      display: "flex",
      overflow: "hidden",
      padding: "16px 0",
      flexDirection: "column",
    },
    content: {
      flex: 1,
      gap: "12px",
      display: "flex",
      overflowY: "auto",
      padding: "16px 0",
      flexDirection: "column",
    },
    actionBar: {
      gap: "8px",
      display: "flex",
      marginX: "-16px",
      marginBottom: 0,
      padding: "20px 16px 32px",
      flexDirection: "column",
      backgroundColor: pallet.white,
      borderRadius: "12px 12px 0 0",
      boxShadow: "0 -5px 10px rgba(0, 0, 0, 0.05)",
    },

    // --- تب‌ها ---
    tabsBox: {
      gap: "12px",
      padding: "4px",
      display: "flex",
      margin: "8px 0 0",
      borderRadius: "12px",
      backgroundColor: figmaColors.blue50,
    },
    tab: (selected) => ({
      flex: 1,
      height: "44px",
      borderRadius: "8px",
      ...text("14px", "20px", 500, selected ? pallet.white : figmaColors.ink),
      backgroundColor: selected ? figmaColors.ink : "transparent",
      "&:hover": {
        backgroundColor: selected ? figmaColors.ink : "transparent",
      },
    }),

    // --- کارت تیره‌ی انتخاب مبلغ ---
    darkCard: {
      gap: "16px",
      padding: "16px",
      display: "flex",
      overflow: "hidden",
      borderRadius: "12px",
      flexDirection: "column",
      border: `1px solid ${figmaColors.blue600}`,
      background:
        "radial-gradient(circle at 100% 0%, rgba(109,95,168,0.55) 0%, rgba(109,95,168,0) 30%), linear-gradient(180deg, #263440 0%, #101C28 60%, #101923 100%)",
    },
    darkTitle: {
      textAlign: "center",
      ...text("14px", "20px", 500, figmaColors.blue50),
    },
    amountBox: {
      padding: "12px",
      display: "flex",
      borderRadius: "10px",
      alignItems: "center",
      justifyContent: "space-between",
      border: "1px solid rgba(255,255,255,0.12)",
      backgroundColor: "rgba(255,255,255,0.12)",
    },
    amountLabel: text("14px", "20px", 400, "#F5F5F5"),
    amountValueRow: {
      gap: "4px",
      display: "flex",
      alignItems: "baseline",
    },
    amountValue: text("16px", "24px", 700, figmaColors.successSurface),
    amountUnit: text("12px", "16px", 400, figmaColors.successSurface),
    sliderHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sliderCaption: text("12px", "18px", 500, "#E3E3E4"),
    sliderValue: text("14px", "20px", 700, "#F5F5F5"),
    slider: {
      height: 4,
      padding: "8px 0",
      direction: "ltr",
      color: "#F5F5F5",
      "& .MuiSlider-thumb": {
        width: 16,
        height: 16,
        backgroundColor: "#F5F5F5",
        border: `2px solid ${figmaColors.blue800}`,
      },
      "& .MuiSlider-rail": { opacity: 1, backgroundColor: "#F5F5F5" },
      "& .MuiSlider-track": { border: "none", backgroundColor: "#536A7E" },
    },
    sliderRange: {
      display: "flex",
      direction: "ltr",
      justifyContent: "space-between",
    },
    sliderRangeText: text("12px", "16px", 400, "#E3E3E4"),

    // --- کارت شاخص‌ها ---
    metricsCard: {
      padding: "8px",
      display: "flex",
      alignItems: "center",
      borderRadius: "12px",
      backgroundColor: figmaColors.neutral50,
      border: `1px solid ${figmaColors.neutral100}`,
    },
    metricItem: {
      flex: 1,
      gap: "8px",
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
    },
    metricDivider: {
      width: "1px",
      height: "48px",
      backgroundColor: figmaColors.neutral100,
    },
    metricLabel: text("12px", "16px", 400, figmaColors.neutral700),
    metricValueRow: {
      gap: "4px",
      display: "flex",
      alignItems: "center",
    },
    metricValue: text("14px", "20px", 700, figmaColors.blue800),
    metricUnit: text("12px", "16px", 400, figmaColors.blue800),
    unitIcon: { width: 24, height: 24 },

    // --- کارت شرایط و ردیف‌ها ---
    termsCard: {
      gap: "16px",
      padding: "12px",
      display: "flex",
      borderRadius: "12px",
      flexDirection: "column",
      backgroundColor: pallet.white,
      border: `1px solid ${figmaColors.neutral100}`,
    },
    termsTitle: {
      textAlign: "center",
      ...text("16px", "24px", 500, figmaColors.blue800),
    },
    termsList: {
      gap: "8px",
      display: "flex",
      flexDirection: "column",
    },
    termsRow: {
      minHeight: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    termsLabel: text("14px", "20px", 400, figmaColors.neutral700),
    termsValue: (tone) => ({
      textAlign: "left",
      ...text(
        "14px",
        "20px",
        700,
        tone === "blue"
          ? figmaColors.blue800
          : tone === "danger"
            ? figmaColors.failText
            : figmaColors.neutral900,
      ),
    }),

    // --- پیام‌ها و باکس‌ها ---
    notice: (tone) => ({
      gap: "12px",
      padding: "12px",
      display: "flex",
      alignItems: "center",
      borderRadius: "8px",
      border: `1px solid ${tone === "warning" ? "#F0D480" : "#9FE3BE"}`,
      backgroundColor:
        tone === "warning" ? figmaColors.warningBg : figmaColors.successSurface,
    }),
    noticeText: (tone) => ({
      flex: 1,
      ...text(
        "12px",
        "18px",
        500,
        tone === "warning" ? figmaColors.warningText : figmaColors.successText,
      ),
    }),
    noticeIcon: (tone) => ({
      fontSize: "32px",
      color: tone === "warning" ? figmaColors.warningIcon : figmaColors.successText,
    }),
    pageTitle: text("16px", "24px", 700, figmaColors.blue800),
    pageDescription: text("14px", "20px", 400, figmaColors.neutral900),

    // --- درخواست ناتمام ---
    pendingCard: {
      gap: "12px",
      padding: "12px",
      display: "flex",
      borderRadius: "12px",
      flexDirection: "column",
      backgroundColor: pallet.white,
      border: `1px solid ${figmaColors.neutral100}`,
    },
    cardHeader: {
      display: "flex",
      alignItems: "center",
      paddingBottom: "12px",
      justifyContent: "space-between",
      borderBottom: `1px solid ${figmaColors.neutral100}`,
    },
    cardTitle: text("14px", "20px", 700, figmaColors.blue800),
    badge: (tone) => ({
      padding: "2px 6px",
      borderRadius: "4px",
      ...text("12px", "16px", 400, BADGE_TONES[tone]?.color),
      backgroundColor: BADGE_TONES[tone]?.backgroundColor,
    }),
    pendingActions: {
      gap: "12px",
      display: "flex",
      paddingTop: "4px",
    },
    cancelButton: {
      flex: 1,
      height: "48px",
      borderRadius: "12px",
      ...text("14px", "20px", 500, figmaColors.failText),
      border: `1px solid ${figmaColors.failText}`,
    },

    // --- پنل‌ها ---
    sheetContent: {
      gap: "16px",
      display: "flex",
      padding: "8px 16px 24px",
      flexDirection: "column",
    },
    sheetIcon: { fontSize: "56px", alignSelf: "center", color: pallet.error },
    sheetTitle: text("16px", "24px", 700, figmaColors.blue800),
    sheetText: {
      whiteSpace: "pre-line",
      ...text("14px", "24px", 400, figmaColors.neutral700),
    },
    sheetActions: { gap: "12px", display: "flex" },
    explanationItem: text("13px", "22px", 400, figmaColors.neutral900),
    explanationItemTitle: { fontWeight: 700 },

    // --- فرم ---

    // --- شرایط و قرارداد ---
    infoBox: {
      gap: "8px",
      padding: "12px",
      display: "flex",
      borderRadius: "12px",
      flexDirection: "column",
      backgroundColor: figmaColors.blue50,
    },
    bulletCard: {
      gap: "16px",
      flex: 1,
      minHeight: 0,
      padding: "12px",
      display: "flex",
      overflowY: "auto",
      borderRadius: "12px",
      flexDirection: "column",
      border: `1px solid ${figmaColors.neutral100}`,
    },
    bulletText: text("13px", "22px", 400, figmaColors.neutral900),
    contractBanner: {
      gap: "12px",
      padding: "16px",
      display: "flex",
      borderRadius: "12px",
      alignItems: "center",
      background: "linear-gradient(180deg, #263440 0%, #101C28 100%)",
    },
    contractBannerText: {
      flex: 1,
      ...text("14px", "22px", 500, "#F5F5F5"),
    },
    contractBox: {
      gap: "12px",
      flex: 1,
      minHeight: 0,
      padding: "12px",
      display: "flex",
      overflowY: "auto",
      borderRadius: "12px",
      flexDirection: "column",
      border: `1px solid ${figmaColors.neutral100}`,
    },
    contractHeading: text("14px", "24px", 700, figmaColors.blue800),
    contractLine: text("14px", "24px", 400, figmaColors.neutral900),
    agreementRow: {
      display: "flex",
      alignItems: "center",
    },
    agreementText: text("14px", "20px", 400, figmaColors.neutral700),

    // --- رسید ---

    // --- تاریخچه ---
    chipsRow: {
      gap: "12px",
      display: "flex",
    },
    chip: (selected) => ({
      flex: 1,
      height: "36px",
      borderRadius: "18px",
      ...text("14px", "20px", 500, selected ? pallet.white : figmaColors.ink),
      backgroundColor: selected ? figmaColors.ink : pallet.white,
      border: `1px solid ${figmaColors.ink}`,
      "&:hover": {
        backgroundColor: selected ? figmaColors.ink : pallet.white,
      },
    }),
    historyList: {
      gap: "12px",
      display: "flex",
      flexDirection: "column",
    },
    historySkeleton: { height: "200px", borderRadius: "12px" },
    cardActions: {
      gap: "12px",
      display: "flex",
    },
    outlineButton: {
      flex: 1,
      height: "48px",
      borderRadius: "12px",
      ...text("14px", "20px", 500, figmaColors.ink),
      border: `1px solid ${figmaColors.ink}`,
    },
    solidButton: {
      flex: 1,
      height: "48px",
      borderRadius: "12px",
      ...text("14px", "20px", 500, pallet.white),
      backgroundColor: figmaColors.ink,
      "&:hover": { backgroundColor: figmaColors.ink },
    },
    emptyState: {
      gap: "12px",
      flex: 1,
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
      justifyContent: "center",
    },
    emptyText: text("12px", "18px", 400, figmaColors.neutral400),
    emptyIcon: { width: 100, height: 100 },
    newRequestButton: {
      gap: "8px",
      height: "42px",
      padding: "0 16px",
      borderRadius: "21px",
      ...text("14px", "20px", 500, figmaColors.ink),
      border: `1px solid ${figmaColors.ink}`,
    },

    // --- جزئیات ---
    summaryCard: {
      gap: "16px",
      padding: "16px",
      display: "flex",
      borderRadius: "12px",
      flexDirection: "column",
      backgroundColor: pallet.white,
      border: `1px solid ${figmaColors.neutral100}`,
    },
    summaryHeader: {
      gap: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    ringsRow: {
      gap: "24px",
      display: "flex",
      justifyContent: "center",
    },
    ringBox: {
      gap: "4px",
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
    },
    ringWrapper: {
      width: 80,
      height: 80,
      display: "flex",
      position: "relative",
      alignItems: "center",
      justifyContent: "center",
    },
    ringTrack: {
      position: "absolute",
      color: figmaColors.blue50,
    },
    ringProgress: {
      position: "absolute",
      color: figmaColors.blue800,
    },
    ringText: text("12px", "16px", 700, figmaColors.blue800),
    ringCaption: text("12px", "16px", 400, figmaColors.neutral700),
    installmentCard: {
      gap: "12px",
      padding: "12px",
      display: "flex",
      borderRadius: "12px",
      flexDirection: "column",
      backgroundColor: pallet.white,
      border: `1px solid ${figmaColors.neutral100}`,
    },
    payableInstallmentCard: {
      cursor: "pointer",
      border: `1px solid ${figmaColors.blue800}`,
    },

    // --- پرداخت قسط ---
    payableBox: {
      padding: "12px",
      display: "flex",
      borderRadius: "12px",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: figmaColors.infoBg,
    },
    payableLabel: text("14px", "20px", 700, figmaColors.blue800),
  };

  return { classes, pallet };
};

export default DiamondInstallmentStyle;
