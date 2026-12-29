import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

const ProgressRing = ({ label, value, caption }) => {
  const { classes } = DiamondInstallmentStyle();

  return (
    <Box sx={classes.ringBox}>
      <Box sx={classes.ringWrapper}>
        <CircularProgress
          size={80}
          value={100}
          thickness={4}
          sx={classes.ringTrack}
          variant="determinate"
        />
        <CircularProgress
          size={80}
          value={value}
          thickness={4}
          sx={classes.ringProgress}
          variant="determinate"
        />
        <Typography sx={classes.ringText}>{label}</Typography>
      </Box>
      <Typography sx={classes.ringCaption}>{caption}</Typography>
    </Box>
  );
};

ProgressRing.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  caption: PropTypes.string.isRequired,
};

export default ProgressRing;
