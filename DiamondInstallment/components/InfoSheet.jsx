import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import PrimaryButton from "components/Buttons/PrimaryButton";
import CustomDrawer from "components/Drawer/Drawer";
import PropTypes from "prop-types";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

// پنل پایین عمومی: تأیید لغو، تکمیل اطلاعات حساب
// اگر secondaryTitle داده بشه دکمه‌ی دوم (اصلی) کنار دکمه‌ی اول میاد
const InfoSheet = ({
  open,
  text,
  title,
  loading,
  onClose,
  showIcon,
  onPrimary,
  primaryTitle,
  onSecondary,
  secondaryTitle,
}) => {
  const { classes } = DiamondInstallmentStyle();

  return (
    <CustomDrawer
      open={open}
      close={onClose}
      wrapperStyle={{ height: "auto" }}
    >
      <Box sx={classes.sheetContent}>
        {showIcon && <WarningAmberRoundedIcon sx={classes.sheetIcon} />}
        {title && <Typography sx={classes.sheetTitle}>{title}</Typography>}
        <Typography sx={classes.sheetText}>{text}</Typography>
        <Box sx={classes.sheetActions}>
          <PrimaryButton
            fullWidth
            loading={loading}
            titleButton={primaryTitle}
            onPrimaryClick={onPrimary}
          />
          {secondaryTitle && (
            <Button sx={classes.outlineButton} onClick={onSecondary}>
              {secondaryTitle}
            </Button>
          )}
        </Box>
      </Box>
    </CustomDrawer>
  );
};

InfoSheet.propTypes = {
  text: PropTypes.string,
  title: PropTypes.string,
  loading: PropTypes.bool,
  showIcon: PropTypes.bool,
  onSecondary: PropTypes.func,
  secondaryTitle: PropTypes.string,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onPrimary: PropTypes.func.isRequired,
  primaryTitle: PropTypes.string.isRequired,
};

export default InfoSheet;
