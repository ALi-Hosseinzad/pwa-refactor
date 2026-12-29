import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import UnitIcon from "newAssets/icons/Unit.svg";
import PropTypes from "prop-types";
import {
  formatDecimal,
  formatNumber,
  formatPercent,
} from "@/utils/helperFunctions";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";
import { formatTimestamp } from "../utils/helperFunctions";
import DetailList from "./DetailList";

// کارت «تعداد توکن / مبلغ هر قسط» و کارت «شرایط وام»؛ مقدارها از پلن انتخابی اسلایدر میان
const LoanSummary = ({ plan }) => {
  const { classes } = DiamondInstallmentStyle();
  const { config } = useInstallmentConfig();

  const rows = [
    {
      label: config.installmentCountLabel,
      value: `${digitsEnToFa(String(plan.installmentCount))} ${config.installmentUnit}`,
    },
    {
      tone: "blue",
      label: config.feeLabel,
      value: formatPercent(plan.feePercent),
    },
    {
      label: config.firstInstallmentLabel,
      value: `${formatNumber(plan.firstInstallmentWithFee)} ${config.rialUnit}`,
    },
    {
      label: config.totalRepaymentLabel,
      value: `${formatNumber(plan.totalRepayment)} ${config.rialUnit}`,
    },
    {
      label: config.firstInstallmentDateLabel,
      value: plan.firstInstallmentDate
        ? formatTimestamp(plan.firstInstallmentDate)
        : config.firstInstallmentDateValue,
    },
  ];

  return (
    <>
      <Box sx={classes.metricsCard}>
        <Box sx={classes.metricItem}>
          <Typography sx={classes.metricLabel}>
            {config.installmentAmountLabel}
          </Typography>
          <Box sx={classes.metricValueRow}>
            <Typography sx={classes.metricValue}>
              {formatNumber(plan.installmentAmount)}
            </Typography>
            <Typography sx={classes.metricUnit}>{config.rialUnit}</Typography>
          </Box>
        </Box>
        <Box sx={classes.metricDivider} />
        <Box sx={classes.metricItem}>
          <Typography sx={classes.metricLabel}>{config.tokenLabel}</Typography>
          <Box sx={classes.metricValueRow}>
            <Box
              alt="unit"
              component="img"
              src={UnitIcon}
              sx={classes.unitIcon}
            />
            <Typography sx={classes.metricValue}>
              {formatDecimal(plan.tokenAmount)}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={classes.termsCard}>
        <Typography sx={classes.termsTitle}>{config.termsTitle}</Typography>
        <DetailList rows={rows} />
      </Box>
    </>
  );
};

LoanSummary.propTypes = {
  plan: PropTypes.shape({
    tokenAmount: PropTypes.number,
    feePercent: PropTypes.number,
    totalRepayment: PropTypes.number,
    installmentCount: PropTypes.number,
    installmentAmount: PropTypes.number,
    firstInstallmentDate: PropTypes.number,
    firstInstallmentWithFee: PropTypes.number,
  }).isRequired,
};

export default LoanSummary;
