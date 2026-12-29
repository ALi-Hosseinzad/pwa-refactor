import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import { useQuery } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import { useLocation, useNavigate } from "react-router-dom";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import { saveReturnFlow } from "../../DiamondTrading/utils/returnFlow";
import { formatDecimal } from "@/utils/helperFunctions";
import DetailList from "../components/DetailList";
import { getDiamondInstallmentConditionsApi } from "../constants/mockServices";
import { DIAMOND_TOKEN_ROUTE } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

const DiamondInstallmentConditions = () => {
  const { classes } = DiamondInstallmentStyle();
  const { requestId, setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { data, refetch, isError, isPending } = useQuery({
    queryKey: ["diamond-installment-conditions", requestId],
    queryFn: () => getDiamondInstallmentConditionsApi({ requestId }),
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });

  const conditions = data?.data?.data;
  const shortage = conditions?.shortageTokenAmount ?? 0;
  const hasShortage = shortage > 0;

  const handleBack = () => {
    setData({ step: 1 });
  };

  const handleConfirm = () => {
    if (hasShortage) {
      // مسیر همین فلو تو sessionStorage ذخیره میشه تا بعد از خرید توکن به همین مرحله برگردیم
      saveReturnFlow({ path: pathname, tokenAmount: shortage });
      navigate(`${DIAMOND_TOKEN_ROUTE}?action=buy&tokenAmount=${shortage}`);
      return;
    }
    setData({ step: 4, prevStep: 3 });
  };

  if (isPending || isError) {
    return (
      <RetryRequest
        isError={isError}
        isPending={isPending}
        onRetry={refetch}
        onBack={handleBack}
      />
    );
  }

  const rows = [
    {
      tone: "blue",
      label: config.conditionsContractLabel,
      value: digitsEnToFa(conditions.contractNumber),
    },
    {
      label: config.conditionsTokenLabel,
      value: `${formatDecimal(conditions.requiredTokenAmount)} ${config.tokenUnit}`,
    },
    ...(hasShortage
      ? [
          {
            label: config.conditionsAvailableLabel,
            value: `${formatDecimal(conditions.availableTokenAmount)} ${config.tokenUnit}`,
          },
        ]
      : []),
  ];

  return (
    <>
      <HeaderBar title={config.title} onClickRightIcon={handleBack} />
      <Box sx={classes.container}>
        <Box sx={classes.fixedContent}>
          <Typography sx={classes.pageTitle}>
            {hasShortage
              ? config.conditionsTitleShortage
              : config.conditionsTitle}
          </Typography>
          <Typography sx={classes.pageDescription}>
            {config.conditionsDescription}
          </Typography>
          {hasShortage && (
            <Box sx={classes.notice("warning")}>
              <Typography sx={classes.noticeText("warning")}>
                {config.shortageNotice}
              </Typography>
              <WarningAmberRoundedIcon sx={classes.noticeIcon("warning")} />
            </Box>
          )}
          <Box sx={classes.infoBox}>
            <DetailList rows={rows} />
          </Box>
          <Box sx={classes.bulletCard}>
            {config.conditionsItems.map((item) => (
              <Typography key={item.title} sx={classes.bulletText}>
                <Box component="span" sx={classes.explanationItemTitle}>
                  {`${item.title}: `}
                </Box>
                {item.text}
              </Typography>
            ))}
          </Box>
        </Box>
        <Box sx={classes.actionBar}>
          <PrimaryButton
            fullWidth
            onPrimaryClick={handleConfirm}
            titleButton={
              hasShortage
                ? config.conditionsConfirmShortage
                : config.conditionsConfirm
            }
          />
        </Box>
      </Box>
    </>
  );
};

export default DiamondInstallmentConditions;
