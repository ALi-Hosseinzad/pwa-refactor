import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import { formatNumber } from "@/utils/helperFunctions";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";
import { formatCompactRial } from "../utils/helperFunctions";

// اسلایدر روی ایندکس پلن‌ها حرکت می‌کنه؛ مبلغ هر مرحله از لیست پلن‌های سرویس میاد
const AmountSliderCard = ({ plans, index, onChange }) => {
  const { classes } = DiamondInstallmentStyle();
  const { config } = useInstallmentConfig();

  const current = plans[index];
  const first = plans[0];
  const last = plans[plans.length - 1];

  return (
    <Box sx={classes.darkCard}>
      <Typography sx={classes.darkTitle}>{config.sliderTitle}</Typography>
      <Box sx={classes.amountBox}>
        <Typography sx={classes.amountLabel}>{config.amountLabel}</Typography>
        <Box sx={classes.amountValueRow}>
          <Typography sx={classes.amountValue}>
            {formatNumber(current.amount)}
          </Typography>
          <Typography sx={classes.amountUnit}>{config.rialUnit}</Typography>
        </Box>
      </Box>
      <Box>
        <Box sx={classes.sliderHeader}>
          <Typography sx={classes.sliderCaption}>
            {config.sliderCaption}
          </Typography>
          <Typography sx={classes.sliderValue}>
            {formatCompactRial(current.amount)}
          </Typography>
        </Box>
        <Slider
          step={1}
          min={0}
          value={index}
          sx={classes.slider}
          max={plans.length - 1}
          onChange={(_, newValue) => onChange(newValue)}
        />
        <Box sx={classes.sliderRange}>
          <Typography sx={classes.sliderRangeText}>
            {formatCompactRial(first.amount)}
          </Typography>
          <Typography sx={classes.sliderRangeText}>
            {formatCompactRial(last.amount)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

AmountSliderCard.propTypes = {
  index: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  plans: PropTypes.arrayOf(PropTypes.shape({ amount: PropTypes.number }))
    .isRequired,
};

export default AmountSliderCard;
