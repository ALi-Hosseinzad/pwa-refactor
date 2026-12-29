import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import PrimaryButton from "components/Buttons/PrimaryButton";
import CustomDrawer from "components/Drawer/Drawer";
import PropTypes from "prop-types";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

// پنل «توضیحات پیش‌خرید اقساطی»؛ فعلا به هیچ اکشنی وصل نشده و فقط کامپوننت ساخته شده
// items: [{ title, text }] و warning از سرویس میان
const ExplanationDrawer = ({
  open,
  items,
  title,
  warning,
  onClose,
  onConfirm,
}) => {
  const { classes } = DiamondInstallmentStyle();

  return (
    <CustomDrawer
      open={open}
      close={onClose}
      wrapperStyle={{ height: "auto" }}
    >
      <Box sx={classes.sheetContent}>
        <Typography sx={classes.sheetTitle}>{title}</Typography>
        {items.map((item, index) => (
          <Typography key={item.title} sx={classes.explanationItem}>
            <Box component="span" sx={classes.explanationItemTitle}>
              {`${index + 1}. ${item.title}: `}
            </Box>
            {item.text}
          </Typography>
        ))}
        {warning && (
          <Box sx={classes.notice("warning")}>
            <Typography sx={classes.noticeText("warning")}>{warning}</Typography>
            <WarningAmberRoundedIcon sx={classes.noticeIcon("warning")} />
          </Box>
        )}
        <PrimaryButton
          fullWidth
          titleButton="تأیید و ادامه"
          onPrimaryClick={onConfirm}
        />
      </Box>
    </CustomDrawer>
  );
};

ExplanationDrawer.propTypes = {
  title: PropTypes.string,
  warning: PropTypes.string,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({ text: PropTypes.string, title: PropTypes.string }),
  ).isRequired,
};

export default ExplanationDrawer;
