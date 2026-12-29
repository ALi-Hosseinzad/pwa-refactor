import { Box, Button, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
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
        <Box sx={classes.actions}>
          <PrimaryButton
            fullWidth
            loading={isPending}
            titleButton="امضا کرده‌ام"
            onPrimaryClick={() => mutate({ requestId })}
          />
          <Button
            sx={classes.outline}
            href={OMID_BANK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            دانلود امیدبانک
          </Button>
        </Box>
      </Box>
    </CustomDrawer>
  );
};

SignatureGuideDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default SignatureGuideDrawer;
