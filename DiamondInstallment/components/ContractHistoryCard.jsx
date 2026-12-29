import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import PropTypes from "prop-types";
import { formatNumber } from "@/utils/helperFunctions";
import { CONTRACT_STATUS_TITLES, DATE_TITLES } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";
import { formatTimestamp } from "../utils/helperFunctions";
import DetailList from "./DetailList";

const BADGE_TONE = { overdue: "danger", unsettled: "info", settled: "success" };

const ContractHistoryCard = ({ contract, onPay, onShowDetail }) => {
  const { classes } = DiamondInstallmentStyle();
  const { config } = useInstallmentConfig();

  const rows = [
    {
      tone: "blue",
      label: config.pendingAmountLabel,
      value: `${formatNumber(contract.amount)} ریال`,
    },
    {
      label: "شماره قسط",
      value: `${digitsEnToFa(String(contract.installmentNumber))} از ${digitsEnToFa(String(contract.installmentCount))}`,
    },
    {
      label: "مبلغ قسط بعدی",
      value: `${formatNumber(contract.nextInstallmentAmount)} ریال`,
    },
    { label: DATE_TITLES[contract.dateType], value: formatTimestamp(contract.date) },
  ];

  return (
    <Box sx={classes.installmentCard}>
      <Box sx={classes.cardHeader}>
        <Typography sx={classes.cardTitle}>
          {`قرارداد شماره ${contract.contractNumber}`}
        </Typography>
        <Typography sx={classes.badge(BADGE_TONE[contract.status] ?? "neutral")}>
          {CONTRACT_STATUS_TITLES[contract.status]}
        </Typography>
      </Box>
      <DetailList rows={rows} />
      <Box sx={classes.cardActions}>
        {contract.canPay && (
          <Button sx={classes.solidButton} onClick={() => onPay(contract)}>
            پرداخت قسط بعدی
          </Button>
        )}
        <Button sx={classes.outlineButton} onClick={() => onShowDetail(contract)}>
          مشاهده جزئیات
        </Button>
      </Box>
    </Box>
  );
};

ContractHistoryCard.propTypes = {
  onPay: PropTypes.func.isRequired,
  onShowDetail: PropTypes.func.isRequired,
  contract: PropTypes.shape({
    date: PropTypes.number,
    canPay: PropTypes.bool,
    amount: PropTypes.number,
    status: PropTypes.string,
    dateType: PropTypes.string,
    contractNumber: PropTypes.string,
    installmentCount: PropTypes.number,
    installmentNumber: PropTypes.number,
    nextInstallmentAmount: PropTypes.number,
  }).isRequired,
};

export default ContractHistoryCard;
