import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import { useMutation, useQuery } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import DiamondTokenIcon from "newAssets/icons/DiamondToken.svg";
import { useState } from "react";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import { getDiamondInstallmentContractApi } from "../constants/mockServices";
import { OTP_SERVICES } from "../constants/otpServices";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

// خط‌هایی که با «ماده» شروع میشن عنوان بخش هستن
const HEADING_PATTERN = /^\s*ماده/;

const DiamondInstallmentContract = () => {
  const { classes } = DiamondInstallmentStyle();
  const { requestId, setData } = useDiamondInstallmentStore();
  const { productType, config } = useInstallmentConfig();
  const [accepted, setAccepted] = useState(false);

  const { data, refetch, isError, isPending } = useQuery({
    queryKey: ["installment-contract", requestId],
    queryFn: () => getDiamondInstallmentContractApi({ requestId }),
    refetchOnWindowFocus: false,
  });

  const { mutate: signContract, isPending: isSigning } = useMutation({
    // TODO: بین ارسال OTP و تأیید آن، مرحله‌ی ورود کد OTP اضافه میشه (فعلاً UI نداره)
    mutationFn: async ({ requestId: id }) => {
      const { sendOtp, verifyOtp } = OTP_SERVICES[productType];
      await sendOtp({ requestId: id });
      return verifyOtp({ requestId: id });
    },
    onSuccess: () => {
      // TODO: انتقال به درگاه پرداخت (IPG) برای پرداخت قسط اول و فعال‌سازی قرارداد
      // بعد از پرداخت، درگاه با orderId تو کوئری برمی‌گرده و کنترلر مستقیم رسید رو باز می‌کنه
    },
  });

  const contract = data?.data?.data;

  const handleBack = () => {
    setData({ step: 3 });
  };

  const handleSign = () => {
    signContract({ requestId });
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

  const lines = String(contract.text ?? "")
    .split("\n")
    .filter((line) => line.trim());

  return (
    <>
      <HeaderBar title={config.title} onClickRightIcon={handleBack} />
      <Box sx={classes.container}>
        <Box sx={classes.fixedContent}>
          <Box sx={classes.contractBanner}>
            <Box
              alt="diamond"
              component="img"
              src={DiamondTokenIcon}
              sx={classes.unitIcon}
            />
            <Typography sx={classes.contractBannerText}>
              {config.contractBannerTitle}
            </Typography>
          </Box>
          <Box sx={classes.notice("warning")}>
            <Typography sx={classes.noticeText("warning")}>
              {config.contractWarning}
            </Typography>
            <WarningAmberRoundedIcon sx={classes.noticeIcon("warning")} />
          </Box>
          <Box sx={classes.contractBox}>
            {lines.map((line) => (
              <Typography
                key={line}
                sx={
                  HEADING_PATTERN.test(line)
                    ? classes.contractHeading
                    : classes.contractLine
                }
              >
                {line}
              </Typography>
            ))}
          </Box>
        </Box>
        <Box sx={classes.actionBar}>
          <Box sx={classes.agreementRow}>
            <Checkbox
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
            />
            <Typography sx={classes.agreementText}>
              {config.contractAccept}
            </Typography>
          </Box>
          <PrimaryButton
            fullWidth
            loading={isSigning}
            disabled={!accepted || isSigning}
            onPrimaryClick={handleSign}
            titleButton={config.contractSign}
          />
        </Box>
      </Box>
    </>
  );
};

export default DiamondInstallmentContract;
