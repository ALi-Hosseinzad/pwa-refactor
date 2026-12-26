import { Box, Button, Typography } from "@mui/material";
import PrimaryButton from "components/Buttons/PrimaryButton";
import CustomDrawer from "components/Drawer/Drawer";
import PropTypes from "prop-types";
import introIcon from "newAssets/icons/sharePurchaseIntro.svg";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const items = [
  ["حداکثر سرمایه‌گذاری ۱۰۰ میلیارد ریال", "تا سقف مجاز اختصاص‌یافته به شما قابل انتخاب است."],
  ["یک‌بار در هر دوره", "در هر دوره فقط یک درخواست قابل ثبت است."],
  ["پرداخت ۱۰٪ پیش‌پرداخت", "۱۰٪ مبلغ درخواست از سپرده حقوق شما برداشت می‌شود."],
];

const OnboardingDrawer = ({ open, onClose }) => {
  const { classes } = SharePurchaseStyle();
  return (
    <CustomDrawer open={open} close={onClose} wrapperStyle={{ height: "auto" }}>
      <Box sx={classes.intro}>
        <img src={introIcon} alt="" height="132" width="132" />
        <Box sx={classes.timeline}>
          {items.map(([title, text]) => (
            <Box key={title} sx={classes.timelineItem}>
              <strong>{title}</strong>
              <Typography sx={classes.paragraph}>{text}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={classes.actions}>
          <Button sx={classes.outline} onClick={onClose}>قبلی</Button>
          <PrimaryButton fullWidth titleButton="متوجه شدم" onPrimaryClick={onClose} />
        </Box>
      </Box>
    </CustomDrawer>
  );
};

OnboardingDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default OnboardingDrawer;
