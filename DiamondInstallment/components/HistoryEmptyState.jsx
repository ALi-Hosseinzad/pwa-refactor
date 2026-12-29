import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import InboxEmptyIcon from "newAssets/icons/InboxEmpty.svg";
import PropTypes from "prop-types";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

// فقط وقتی onNewRequest داده بشه دکمه‌ی «ثبت درخواست جدید» نشون داده میشه
const HistoryEmptyState = ({ onNewRequest }) => {
  const { classes } = DiamondInstallmentStyle();

  return (
    <Box sx={classes.emptyState}>
      <Box
        alt="empty"
        component="img"
        src={InboxEmptyIcon}
        sx={classes.emptyIcon}
      />
      <Typography sx={classes.emptyText}>نتیجه‌ای یافت نشد!</Typography>
      {onNewRequest && (
        <Button sx={classes.newRequestButton} onClick={onNewRequest}>
          <AddRoundedIcon />
          ثبت درخواست جدید
        </Button>
      )}
    </Box>
  );
};

HistoryEmptyState.propTypes = { onNewRequest: PropTypes.func };

export default HistoryEmptyState;
