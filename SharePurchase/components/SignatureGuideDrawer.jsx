import { Box, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import TwinInlineButton from "components/Buttons/TwinInlineButton";
import CustomDrawer from "components/Drawer/Drawer";
import PropTypes from "prop-types";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import { postSharePurchaseSignatureApi } from "../constants/mockServices";
import { OMID_BANK_URL } from "../constants/links";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const SignatureGuideDrawer = ({ open, onClose }) => {
  const { classes } = SharePurchaseStyle();
  const { requestId, setData } = useSharePurchaseStore();
  const { mutate, isPending } = useMutation({
    mutationFn: postSharePurchaseSignatureApi,
    onSuccess: ({ data: { data } }) => {
      if (data.confirmed) {
        setData({ step: "receipt", receiptId: data.receiptId });
        return;
      }
      onClose();
      setData({ warning: data.warning || "امضای قرارداد هنوز تأیید نشده است." });
    },
    onError: (error) => {
      onClose();
      setData({ warning: error.response?.data?.message || "بررسی وضعیت امضا انجام نشد. دوباره تلاش کنید." });
    },
  });

  return (
    <CustomDrawer
      open={open}
      close={() => {
        if (!isPending) onClose();
      }}
      wrapperStyle={{ height: "auto" }}
    >
      <Box sx={classes.sheet}>
        <Typography sx={classes.sheetTitle}>امضای قرارداد سهام وامید</Typography>
        <Typography sx={classes.paragraph}>
          مشتری گرامی،<br />
          در صورتی که قرارداد خود را امضا کرده‌اید، برای ادامه فرایند گزینه «امضا کرده‌ام» را انتخاب کنید.
          در غیر این صورت، از طریق اپلیکیشن اندروید یا iOS امیدبانک قرارداد خود را امضا کنید.
          <br />پس از امضا، می‌توانید ادامه فرایند را از امیدبانک دنبال کنید.
        </Typography>
        <TwinInlineButton
          titleButton="امضا کرده‌ام"
          titleButtonSecondary="دانلود امیدبانک"
          loading={isPending}
          onPrimaryClick={() => {
            if (!isPending) mutate({ requestId });
          }}
          onSecondaryClick={() => window.open(OMID_BANK_URL, "_blank", "noopener,noreferrer")}
          showSecondary
        />
      </Box>
    </CustomDrawer>
  );
};

SignatureGuideDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default SignatureGuideDrawer;
