import { Box, Button, Typography } from "@mui/material";
import HeaderBar from "components/headerBar/HeaderBar";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import { purchaseDetails } from "../constants/purchaseDetails";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const SharePurchaseDetails = () => {
  const { classes } = SharePurchaseStyle();
  const { setData } = useSharePurchaseStore();
  return (
    <>
      <HeaderBar title="توضیحات" onClickRightIcon={() => setData({ step: "home" })} />
      <Box sx={classes.container}>
        <Box sx={classes.content}>
          <Box sx={classes.row}>
            <Typography sx={classes.heading}>قوانین و مقررات سهام وامید</Typography>
            <Button sx={classes.link} onClick={() => setData({ onboardingOpen: true })}>
              مشاهده شرایط سهام وامید
            </Button>
          </Box>
          <Box sx={classes.details}>
            {purchaseDetails.map(({ title, text }) => (
              <Box key={title}>
                <strong>{title}</strong>
                <Typography sx={classes.paragraph}>{text}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SharePurchaseDetails;
