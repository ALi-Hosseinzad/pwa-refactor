import { Box, Button, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import CustomDrawer from "components/Drawer/Drawer";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import { postSharePurchaseSignatureApi } from "../constants/mockServices";
import { OMID_BANK_URL } from "../constants/links";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const SharePurchaseSignature = () => {
  const { classes } = SharePurchaseStyle();
  const { requestId, setData } = useSharePurchaseStore();
  const { mutate, isPending } = useMutation({
    mutationFn: postSharePurchaseSignatureApi,
    onSuccess: ({ data: { data } }) => {
      if (data.confirmed) setData({ step: "receipt", receiptId: data.receiptId });
    },
  });

  return (
    <CustomDrawer
      open
      close={() => {
        if (!isPending) setData({ step: "contract" });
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

export default SharePurchaseSignature;
