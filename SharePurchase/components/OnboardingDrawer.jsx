import { Box, Typography } from "@mui/material";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import TwinInlineButton from "components/Buttons/TwinInlineButton";
import CustomDrawer from "components/Drawer/Drawer";
import PropTypes from "prop-types";
import { useState } from "react";
import investment from "newAssets/icons/sharePurchaseIntroPeriod.svg";
import period from "newAssets/icons/sharePurchaseIntroPeriod.svg";
import payment from "newAssets/icons/sharePurchaseIntroPayment.svg";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const items = [
  [investment, "حداکثر سرمایه‌گذاری ۱۰۰ میلیارد ریال", "تا سقف مجاز اختصاص‌یافته به شما قابل انتخاب است."],
  [period, "یک‌بار در هر دوره", "در هر دوره فقط یک درخواست قابل ثبت است."],
  [payment, "پرداخت ۱۰٪ پیش‌پرداخت", "۱۰٪ مبلغ درخواست از سپرده حقوق شما برداشت می‌شود."],
];

const OnboardingDrawer = ({ open, onClose }) => {
  const { classes } = SharePurchaseStyle();
  const [current, setCurrent] = useState(0);
  const last = current === items.length - 1;
  const close = () => {
    setCurrent(0);
    onClose();
  };
  return (
    <CustomDrawer open={open} close={close} wrapperStyle={{ height: "auto" }}>
      <Box sx={classes.intro}>
        <img src={items[current][0]} alt="" height="110" width="110" />
        <Box sx={classes.timeline} aria-live="polite">
          {items.slice(0, current + 1).map(([, title, text], index) => (
            <Box key={title} sx={classes.timelineItem} aria-current={index === current ? "step" : undefined}>
              <strong>{title}</strong>
              <Typography sx={classes.paragraph}>{text}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ width: "100%" }}>
          {current > 0 ? (
            <TwinInlineButton
              titleButton={last ? "متوجه شدم" : "بعدی"}
              titleButtonSecondary="قبلی"
              onPrimaryClick={last ? close : () => setCurrent(current + 1)}
              onSecondaryClick={() => setCurrent(current - 1)}
              showSecondary={current > 0}
            />
          ) : (
            <PrimaryButton
              sx={{ marginBottom: 0 }}
              fullWidth
              titleButton="بعدی"
              onPrimaryClick={() => setCurrent(current + 1)}
            />
          )}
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
