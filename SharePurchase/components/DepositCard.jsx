import { Box, Typography } from "@mui/material";
import PropTypes from "prop-types";
import bankIcon from "newAssets/icons/sharePurchaseBank.svg";
import SharePurchaseStyle from "../styles/SharePurchase.style";
import { persian, price } from "../utils/helperFunctions";

const DepositCard = ({ deposit }) => {
  const { classes } = SharePurchaseStyle();
  return (
    <Box sx={classes.deposit}>
      <Typography sx={classes.label}>سپرده پرداخت سهم نقدی:</Typography>
      <Box sx={classes.inline}>
        <img src={bankIcon} alt="" width="40" height="40" />
        <Box>
          <b dir="ltr">{persian(deposit.number)}</b>
          <Typography sx={classes.small}>{deposit.name}</Typography>
        </Box>
      </Box>
      <Box sx={[classes.row, classes.balance]}>
        موجودی <strong>{price(deposit.balance)}</strong>
      </Box>
    </Box>
  );
};

DepositCard.propTypes = {
  deposit: PropTypes.shape({
    number: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    balance: PropTypes.number.isRequired,
  }).isRequired,
};

export default DepositCard;
