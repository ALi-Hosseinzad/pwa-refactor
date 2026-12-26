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
          <img src={logo} alt="" width="44" height="44" />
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
            <Box sx={classes.row}>سهم نقدی شما (پیش پرداخت) <b>{price(home.maxCash)}</b></Box>
          </Box>
          <Box sx={[classes.inline, classes.small]}>
            <InfoOutlinedIcon fontSize="small" />
            تنها با پرداخت سهم نقدی و تأمین باقیمانده از اقساط کسر از حقوق، شما سهام‌دار می‌شوید.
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
