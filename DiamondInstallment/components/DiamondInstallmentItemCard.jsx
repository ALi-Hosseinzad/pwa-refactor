import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import PropTypes from "prop-types";
import { formatNumber } from "@/utils/helperFunctions";
import { INSTALLMENT_STATUS_TITLES } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";
import { formatTimestamp } from "../utils/helperFunctions";
import DetailList from "./DetailList";

// فقط قسطِ سررسید (isPayable) قابل لمسه و با لمسش صفحه‌ی پرداخت باز میشه
const DiamondInstallmentItemCard = ({ installment, onPay }) => {
  const { classes } = DiamondInstallmentStyle();
  const { config } = useInstallmentConfig();

  const rows = [
    {
      label: config.installmentStatusLabel,
      value: (
        <Typography
          component="span"
          sx={classes.badge(installment.status === "paid" ? "success" : "info")}
        >
          {INSTALLMENT_STATUS_TITLES[installment.status]}
        </Typography>
      ),
    },
    {
      label: config.installmentDueDate,
      value: formatTimestamp(installment.dueDate),
    },
    {
      label: config.installmentPaidAmount,
      value: `${formatNumber(installment.paidAmount)} ${config.rialUnit}`,
    },
    {
      label: config.installmentPenalty,
      value: `${formatNumber(installment.penaltyAmount)} ${config.rialUnit}`,
    },
  ];

  return (
    <Box
      sx={[
        classes.installmentCard,
        installment.isPayable && classes.payableInstallmentCard,
      ]}
      onClick={installment.isPayable ? () => onPay(installment) : undefined}
    >
      <Box sx={classes.cardHeader}>
        <Typography sx={classes.cardTitle}>
          {`${config.installmentTitle} ${digitsEnToFa(String(installment.installmentNumber))}`}
        </Typography>
        <Typography sx={classes.cardTitle}>
          {`${formatNumber(installment.amount)} ${config.rialUnit}`}
        </Typography>
      </Box>
      <DetailList rows={rows} />
    </Box>
  );
};

DiamondInstallmentItemCard.propTypes = {
  onPay: PropTypes.func.isRequired,
  installment: PropTypes.shape({
    amount: PropTypes.number,
    status: PropTypes.string,
    dueDate: PropTypes.number,
    isPayable: PropTypes.bool,
    paidAmount: PropTypes.number,
    penaltyAmount: PropTypes.number,
    installmentNumber: PropTypes.number,
  }).isRequired,
};

export default DiamondInstallmentItemCard;
