import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

// ردیف‌های «برچسب - مقدار»؛ tone: blue | danger
const DetailList = ({ rows }) => {
  const { classes } = DiamondInstallmentStyle();

  return (
    <Box sx={classes.termsList}>
      {rows.map((row) => (
        <Box key={row.label} sx={classes.termsRow}>
          <Typography sx={classes.termsLabel}>{row.label}</Typography>
          <Typography sx={classes.termsValue(row.tone)}>{row.value}</Typography>
        </Box>
      ))}
    </Box>
  );
};

DetailList.propTypes = {
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      tone: PropTypes.string,
      label: PropTypes.string.isRequired,
      value: PropTypes.node,
    }),
  ).isRequired,
};

export default DetailList;
