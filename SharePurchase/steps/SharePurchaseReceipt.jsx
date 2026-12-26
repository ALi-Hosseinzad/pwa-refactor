import { Alert, Box, Button, Snackbar, Typography } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PrimaryButton from "components/Buttons/PrimaryButton";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import ShareTransactionResultModal from "components/TransactionReceipt/components/ShareTransactionResultModal";
import successIcon from "newAssets/icons/sharePurchaseSuccess.svg";
import failureIcon from "newAssets/icons/sharePurchaseFailure.svg";
import { useRef } from "react";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import { getSharePurchaseReceiptApi } from "../constants/mockServices";
import usePurchaseQuery from "../hooks/usePurchaseQuery";
import useReceiptShare from "../hooks/useReceiptShare";
import SharePurchaseStyle from "../styles/SharePurchase.style";
import { persian, price } from "../utils/helperFunctions";

const SharePurchaseReceipt = () => {
  const { classes } = SharePurchaseStyle();
  const { receiptId, goHome } = useSharePurchaseStore();
  const receiptRef = useRef(null);
  const { error, clearError, modal } = useReceiptShare(receiptRef, receiptId);
  const { data, isError, isPending, refetch } = usePurchaseQuery(
    ["receipt", receiptId],
    () => getSharePurchaseReceiptApi({ receiptId }),
  );

  if (!data || isError) {
    return <RetryRequest isPending={isPending} isError={isError} onRetry={refetch} onBack={goHome} />;
  }

  const { success, type, date, amount, approvedAmount, signedAt, trackingCode } = data;
  const signed = type === "signature" && success;
  const title = signed ? "قرارداد شما با موفقیت امضا شد!" : "درخواست شما با موفقیت ثبت شد!";
  const details = signed
    ? [["مبلغ تأیید شده", price(approvedAmount)], ["تاریخ امضای قرارداد", persian(signedAt)]]
    : [["تاریخ ثبت", persian(date)], ["مبلغ درخواست", price(amount)]];
  details.push(["شماره پیگیری", persian(trackingCode)]);
  const shareText = [title, ...details.map(([label, value]) => label + ": " + value)].join("\n");

  return (
    <>
      <HeaderBar
        title={success && !signed ? "درخواست خرید سهام وامید" : ""}
        rightIcon={<CloseRoundedIcon />}
        onClickRightIcon={goHome}
      />
      <Box sx={classes.container}>
        <Box sx={classes.content}>
          <Box ref={receiptRef} sx={classes.receipt}>
            <img alt="" src={success ? successIcon : failureIcon} width="160" height="160" />
            <Typography sx={classes.result(success)}>
              {success ? title : "درخواست شما با خطا مواجه شد!"}
            </Typography>
            {!success && (
              <Typography sx={classes.label}>
                متأسفانه درخواست خرید سهام وامید شما ثبت نشد. لطفاً دوباره تلاش کنید.
              </Typography>
            )}
            <Box sx={classes.receiptRows}>
              {details.map(([label, value]) => (
                <Box key={label} sx={classes.row}>
                  <span>{label}</span><strong dir="auto">{value}</strong>
                </Box>
              ))}
            </Box>
          </Box>
          {success && !signed && (
            <Box sx={classes.next}>
              <strong>گام بعدی: امضای قرارداد</strong>
              <Typography sx={classes.small}>
                ثبت درخواست شما به‌معنای نهایی‌شدن خرید نیست. پس از آماده‌شدن قرارداد،
                از طریق اطلاع‌رسانی بانک به شما اعلام خواهد شد. برای نهایی‌کردن خرید،
                لازم است پس از دریافت اطلاعیه قرارداد خود را در امیدبانک امضا کنید.
              </Typography>
            </Box>
          )}
        </Box>
        <Box sx={classes.actionBar}>
          {success ? (
            <Button sx={classes.outline} onClick={signed ? () => modal.setOpen(true) : goHome}>
              {signed ? "اشتراک گذاری" : "متوجه شدم"}
            </Button>
          ) : (
            <PrimaryButton fullWidth titleButton="متوجه شدم" onPrimaryClick={goHome} />
          )}
        </Box>
      </Box>
      {signed && <ShareTransactionResultModal {...modal} shareText={shareText} />}
      <Snackbar open={Boolean(error)} autoHideDuration={4000} onClose={clearError}>
        <Alert severity="error" onClose={clearError}>{error}</Alert>
      </Snackbar>
    </>
  );
};

export default SharePurchaseReceipt;
