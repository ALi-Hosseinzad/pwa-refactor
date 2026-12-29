import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import PropTypes from "prop-types";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

// options: [{ value, title }] به ترتیب نمایش از راست به چپ
const FilterChips = ({ value, options, onChange }) => {
  const { classes } = DiamondInstallmentStyle();

  return (
    <Box sx={classes.chipsRow}>
      {options.map((option) => (
        <Button
          key={option.value}
          sx={classes.chip(option.value === value)}
          onClick={() => onChange(option.value)}
        >
          {option.title}
        </Button>
      ))}
    </Box>
  );
};

FilterChips.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({ title: PropTypes.string, value: PropTypes.string }),
  ).isRequired,
};

export default FilterChips;
