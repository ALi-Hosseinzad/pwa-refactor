import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { Box, ButtonBase, IconButton, Typography } from "@mui/material";
import CustomDrawer from "components/Drawer/Drawer";
import PropTypes from "prop-types";
import { useState } from "react";
import SharePurchaseStyle from "../styles/SharePurchase.style";
import { price } from "../utils/helperFunctions";

const AmountSelector = ({ plans, value, onChange }) => {
  const { classes } = SharePurchaseStyle();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <ButtonBase
        sx={classes.selector}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Box component="span" sx={value ? classes.floating : classes.muted}>
          {value ? "انتخاب مبلغ" : "پیشنهادهای مبلغ"}
        </Box>
        {value && <b>{price(value).replace(" ریال", "")}</b>}
        <Box sx={classes.unit}>ریال <KeyboardArrowDownRoundedIcon /></Box>
      </ButtonBase>
      <CustomDrawer open={open} close={close} wrapperStyle={{ height: "auto" }}>
        <Box sx={classes.sheet}>
          <Box sx={classes.row}>
            <Typography sx={classes.heading}>مبلغ مورد نظر را انتخاب کنید</Typography>
            <IconButton aria-label="بستن" onClick={close}><CloseRoundedIcon /></IconButton>
          </Box>
          <Box sx={classes.options}>
            {plans.map(({ amount }) => (
              <ButtonBase
                key={amount}
                sx={classes.option}
                aria-pressed={value === amount}
                onClick={() => {
                  onChange(amount);
                  close();
                }}
              >
                {price(amount)}
              </ButtonBase>
            ))}
          </Box>
        </Box>
      </CustomDrawer>
    </>
  );
};

AmountSelector.propTypes = {
  plans: PropTypes.arrayOf(PropTypes.shape({ amount: PropTypes.number.isRequired })).isRequired,
  value: PropTypes.number,
  onChange: PropTypes.func.isRequired,
};

export default AmountSelector;
