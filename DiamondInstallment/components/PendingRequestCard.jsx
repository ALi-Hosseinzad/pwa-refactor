import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import PropTypes from "prop-types";
import { formatNumber, formatPercent } from "@/utils/helperFunctions";
import { REQUEST_STATUS_TITLES } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";
import { formatTimestamp } from "../utils/helperFunctions";
import DetailList from "./DetailList";

const PendingRequestCard = ({ request, onContinue, onCancel }) => {
  const { classes } = DiamondInstallmentStyle();
  const { config } = useInstallmentConfig();

  const rows = [
    {
      tone: "blue",
      label: config.pendingAmountLabel,
      value: `${formatNumber(request.amount)} ${config.rialUnit}`,
    },
    {
      label: config.installmentCountLabel,
      value: `${digitsEnToFa(String(request.installmentCount))} ${config.installmentUnit}`,
    },
    { label: config.pendingFeeLabel, value: formatPercent(request.feePercent) },
    { label: config.pendingDeadlineLabel, value: formatTimestamp(request.deadline) },
  ];

  return (
    <Box sx={classes.pendingCard}>
      <Box sx={classes.cardHeader}>
        <Typography sx={classes.cardTitle}>{config.pendingTitle}</Typography>
        <Typography sx={classes.badge("neutral")}>
          {REQUEST_STATUS_TITLES[request.status]}
        </Typography>
      </Box>
      <DetailList rows={rows} />
      <Box sx={classes.pendingActions}>
        <Button sx={classes.solidButton} onClick={onContinue}>
          {config.continueRequest}
        </Button>
        <Button sx={classes.cancelButton} onClick={onCancel}>
          {config.cancelRequest}
        </Button>
      </Box>
    </Box>
  );
};

PendingRequestCard.propTypes = {
  onCancel: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
  request: PropTypes.shape({
    amount: PropTypes.number,
    deadline: PropTypes.number,
    feePercent: PropTypes.number,
    status: PropTypes.string,
    installmentCount: PropTypes.number,
  }).isRequired,
};

export default PendingRequestCard;
