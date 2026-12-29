import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import PropTypes from "prop-types";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

const DiamondInstallmentTabs = ({ value, onChange }) => {
  const { classes } = DiamondInstallmentStyle();
  const { config } = useInstallmentConfig();

  const tabs = [
    { value: "history", title: config.historyTab },
    { value: "new", title: config.newTab },
  ];

  return (
    <Box sx={classes.tabsBox}>
      {tabs.map((tab) => (
        <Button
          key={tab.value}
          sx={classes.tab(tab.value === value)}
          onClick={() => onChange(tab.value)}
        >
          {tab.title}
        </Button>
      ))}
    </Box>
  );
};

DiamondInstallmentTabs.propTypes = {
  value: PropTypes.oneOf(["new", "history"]).isRequired,
  onChange: PropTypes.func.isRequired,
};

export default DiamondInstallmentTabs;
