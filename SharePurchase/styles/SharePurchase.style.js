import cardBackground from "newAssets/icons/sharePurchaseBackground.svg";
import getDesignTokens from "@/Theme/theme";

const ink = "#002341";
const blue800 = "#092A47";
const neutral700 = "#565656";
const infoText = "#0564AA";
const border = "1px solid #E3E3E4";
const column = { display: "flex", flexDirection: "column" };
const inline = { display: "flex", alignItems: "center", gap: "8px" };
const row = { ...inline, justifyContent: "space-between" };
const label = { fontSize: "14px", lineHeight: "24px", fontWeight: 400 };
const heading = {
  ...label,
  lineHeight: "20px",
  fontWeight: 700,
  color: blue800,
};
const small = { fontSize: "12px", lineHeight: "20px" };
const panel = {
  ...column,
  ...label,
  border,
  gap: "16px",
  padding: "12px",
  borderRadius: "12px",
  marginBottom: "32px",
};
const statuses = {
  pending: { backgroundColor: "#FFF4CC", color: "#7A5B00" },
  ready: { backgroundColor: "#E7F3FF", color: infoText },
  signed: { backgroundColor: "#CEFFE3", color: "#0A6B3B" },
};

const SharePurchaseStyle = () => {
  const { pallet } = getDesignTokens();
  const white = pallet.white;
  const sheet = {
    ...column,
    gap: "16px",
    maxHeight: "85dvh",
    overflowY: "auto",
    padding: "8px 16px calc(24px + env(safe-area-inset-bottom))",
    color: ink,
    boxSizing: "border-box",
  };
  const classes = {
    row,
    inline,
    panel,
    heading,
    small,
    label,
    sheet,
    container: {
      ...column,
      height: "calc(100dvh - 155px)",
      color: ink,
      position: "relative",
    },
    content: {
      ...column,
      flex: 1,
      minHeight: 0,
      overflowY: "auto",
      gap: "12px",
      padding: "16px 0",
      "& > *": { flexShrink: 0 },
    },
    banner: {
      ...column,
      ...label,
      gap: "12px",
      padding: "16px",
      color: white,
      borderRadius: "12px",
      background: `#101D2A url("${cardBackground}") center / cover no-repeat`,
    },
    infoButton: {
      ...small,
      color: white,
      backgroundColor: "#FFFFFF24",
      flexShrink: 0,
      padding: "6px 8px",
      borderRadius: "8px",
    },
    limits: {
      ...small,
      borderRadius: "10px",
      backgroundColor: "#FFFFFF1A",
      paddingInline: "12px",
      "& > div": { minHeight: "48px", flexWrap: "wrap" },
      "& > div + div": { borderTop: "1px solid #FFFFFF24" },
    },
    selector: {
      ...row,
      ...label,
      width: "100%",
      height: "48px",
      padding: "0 12px",
      border: "1px solid #656565",
      borderRadius: "12px",
      color: ink,
      position: "relative",
      "&:focus-visible": {
        outline: "2px solid #0564AA",
        outlineOffset: "-2px",
      },
    },
    unit: { ...inline, marginInlineStart: "auto" },
    muted: { color: neutral700 },
    floating: {
      ...small,
      position: "absolute",
      top: "-11px",
      insetInlineStart: "10px",
      paddingInline: "4px",
      color: neutral700,
      backgroundColor: white,
    },
    options: { ...column, gap: "8px", minHeight: 0, overflowY: "auto" },
    option: {
      ...heading,
      width: "100%",
      minHeight: "56px",
      borderRadius: "10px",
      border: "1px solid #F3F3F3",
      "&[aria-pressed=true]": { backgroundColor: "#EFF7FF" },
    },
    breakdown: {
      paddingInline: "12px",
      marginTop: "-4px",
      backgroundColor: "#F6F6F6",
      borderRadius: "10px",
      "& > div": { minHeight: "44px" },
      "& > div + div": { borderTop: border },
    },
    deposit: {
      ...column,
      gap: "14px",
      padding: "12px",
      marginTop: "8px",
      borderRadius: "12px",
      backgroundColor: "#F0F7FE",
    },
    balance: { paddingTop: "10px", borderTop: "1px solid #B8C8D4" },
    acceptance: {
      ...inline,
      ...label,
      flexWrap: "wrap",
      gap: "4px",
      color: neutral700,
      "& .MuiButton-root": { fontSize: "inherit", color: infoText, padding: 0 },
      // "& .MuiCheckbox-root": { padding: "4px", color: ink },
    },
    highlight: {
      ...column,
      gap: "12px",
      padding: "12px",
      b

orderRadius: "8px",
      backgroundColor: "#F0F7FE",
    },
    badge: (status) => ({
      ...small,
      lineHeight: "16px",
      fontWeight: 400,
      padding: "2px 6px",
      borderRadius: "4px",
      ...statuses[status],
    }),
    hint: { ...inline, ...small, color: "#3A556C" },
    link: { ...small, color: infoText, padding: 0 },
    details: { ...panel, color: "#363636" },
    paragraph: { ...label, whiteSpace: "pre-line", color: neutral700 },
    rules: {
      ...label,
      overflowY: "auto",
      whiteSpace: "pre-line",
      color: neutral700,
    },
    sheetTitle: {
      ...heading,
      fontSize: "16px",
      lineHeight: "24px",
      textAlign: "center",
    },
    outline: {
      ...heading,
      fontWeight: 500,
      color: ink,
      width: "100%",
      borderRadius: "12px",
      border: "1px solid " + ink,
      minHeight: "48px",
      backgroundColor: white,
    },
    intro: { ...sheet, minHeight: "min(700px, 85dvh)", alignItems: "center" },
    timeline: { ...column, width: "100%", marginBlock: "24px auto" },
    timelineItem: {
      position: "relative",
      paddingInlineStart: "38px",
      paddingBottom: "16px",
      "&::before": {
        content: '""',
        position: "absolute",
        insetInlineStart: 0,
        top: "2px",
        boxSizing: "border-box",
        width: "22px",
        height: "22px",
        border: "8px solid " + ink,
        borderRadius: "50%",
      },
      "&:not(:last-child)::after": {
        content: '""',
        position: "absolute",
        insetInlineStart: "10px",
        top: "30px",
        bottom: "4px",
        width: "2px",
        backgroundColor: ink,
      },
    },
    contract: {
      padding: "20px 16px",
      backgroundColor: "#F6F6F6",
      border,
      borderRadius: "14px",
      fontSize: "14px",
      lineHeight: "28px",
      overflowWrap: "anywhere",
      color: "#343434",
      "& p": { whiteSpace: "pre-line" },
      "& table": { width: "100%", tableLayout: "fixed" },
      "& td, & th": { border },
      "& h1, & h2, & h3": heading,
    },
    contractSubtitle: {
      ...label,
      color: infoText,
      textAlign: "center",
      marginBlock: "8px 24px",
    },
    receipt: {
      ...column,
      alignItems: "center",
      padding: "24px 12px",
      backgroundColor: white,
    },
    receiptRows: {
      ...column,
      ...label,
      gap: "24px",
      marginTop: "48px",
      width: "100%",
      "& span": { color: "#757575" },
    },
    result: (success) => ({
      ...heading,
      textAlign: "center",
      color: success ? "#0A6B3B" : "#A30000",
      marginBlock: "16px 8px",
    }),
    next: {
      ...column,
      ...label,
      gap: "10px",
      padding: "14px",
      backgroundColor: "#E2F0FF",
      borderRadius: "12px",
      marginTop: "auto",
    },
  };
  return { classes };
};

export default SharePurchaseStyle;
