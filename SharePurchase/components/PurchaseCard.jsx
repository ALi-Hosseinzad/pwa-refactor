import { Box, Button } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PropTypes from "prop-types";
import logo from "newAssets/icons/sharePurchaseLogo.svg";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import SharePurchaseStyle from "../styles/SharePurchase.style";
import { price } from "../utils/helperFunctions";

const PurchaseCard = ({ home }) => {
  const { setData } = useSharePurchaseStore();
  const { classes } = SharePurchaseStyle();

  return (
    <Box sx={classes.banner}>
      <Box sx={classes.row}>
        <Box sx={classes.inline}>
          <img src={logo} alt="" width="48" height="48" />
          خرید اقساطی سهام وامید
        </Box>
        <Button sx={classes.infoButton} onClick={() => setData({ step: "details" })}>
          توضیحات
        </Button>
      </Box>
      {home.request ? (
        <Box sx={classes.label}>
          فرصتی برای سرمایه‌گذاری با<br />
          پرداخت بخشی از مبلغ بصورت اقساط و کسر از حقوق
        </Box>
      ) : (
        <>
          <Box sx={classes.limits}>
            <Box sx={classes.row}>سقف مجاز شما <b>{price(home.maxAmount)}</b></Box>
            <Box sx={classes.row}>سهم نقدی شما (۱۰٪ پیش‌پرداخت) <b>{price(home.maxCash)}</b></Box>
          </Box>
          <Box sx={[classes.inline, classes.small]}>
            <InfoOutlinedIcon fontSize="small" />
            ۹۰٪ باقی‌مانده مبلغ خرید را بانک پرداخت می‌کند و اقساط آن از حقوق شما کسر می‌شود.
          </Box>
        </>
      )}
    </Box>
  );
};

PurchaseCard.propTypes = {
  home: PropTypes.shape({
    request: PropTypes.object,
    maxAmount: PropTypes.number,
    maxCash: PropTypes.number,
  }).isRequired,
};

export default PurchaseCard;
