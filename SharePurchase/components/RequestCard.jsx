import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Box } from "@mui/material";
import PropTypes from "prop-types";
import SharePurchaseStyle from "../styles/SharePurchase.style";
import { persian, price, statusLabels } from "../utils/helperFunctions";

const RequestCard = ({ request }) => {
  const { classes } = SharePurchaseStyle();
  const { status, period, amount, approvedAmount, date, trackingCode } = request;
  return (
    <Box sx={classes.panel}>
      <Box sx={classes.row}>
        <strong>{period}</strong>
        <Box sx={classes.badge(status)}>{statusLabels[status]}</Box>
      </Box>
      <Box sx={classes.highlight}>
        <Box sx={classes.row}>مبلغ درخواست <b>{price(amount)}</b></Box>
        {approvedAmount != null && (
          <Box sx={classes.row}>مبلغ تأیید شده <b>{price(approvedAmount)}</b></Box>
        )}
      </Box>
      <Box sx={classes.row}>تاریخ ثبت <b dir="ltr">{persian(date)}</b></Box>
      <Box sx={classes.row}>شماره پیگیری <b>{persian(trackingCode)}</b></Box>
      {status === "pending" && (
        <Box sx={classes.hint}>
          <InfoOutlinedIcon fontSize="small" />
          قرارداد شما هنوز آماده امضا نیست. پس از اطلاع‌رسانی بانک می‌توانید آن را امضا کنید.
        </Box>
      )}
    </Box>
  );
};

RequestCard.propTypes = {
  request: PropTypes.shape({
    status: PropTypes.oneOf(["pending", "ready", "signed"]).isRequired,
    period: PropTypes.string,
    amount: PropTypes.number,
    approvedAmount: PropTypes.number,
    date: PropTypes.string,
    trackingCode: PropTypes.string,
  }).isRequired,
};

export default RequestCard;
