import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import TwinInlineButton from "components/Buttons/TwinInlineButton";
import HeaderBar from "components/headerBar/HeaderBar";
import PaymentMethod from "components/PaymentMethod/PaymentMethod";
import RetryRequest from "components/Retry/Retry";
import { useState } from "react";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import { formatDecimal, formatNumber } from "@/utils/helperFunctions";
import DetailList from "../components/DetailList";
import {
  getDiamondInstallmentPayInfoApi,
  postDiamondInstallmentPayApi,
} from "../constants/mockServices";
import { PAYMENT_METHOD_TITLES } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

const TOKEN_METHOD = "token";

const DiamondInstallmentPay = () => {
  const { classes } = DiamondInstallmentStyle();
  const { prevStep, installmentId, setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();
  const queryClient = useQueryClient();
  const [selectedMethod, setSelectedMethod] = useState("");

  const userInfo = queryClient.getQueryData(["userInfo"]);

  const { data, refetch, isError, isPending } = useQuery({
    queryKey: ["diamond-installment-pay-info", installmentId],
    queryFn: () => getDiamondInstallmentPayInfoApi({ installmentId }),
    enabled: !!installmentId,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });

  const { mutate: payInstallment, isPending: isPaying } = useMutation({
    mutationFn: postDiamondInstallmentPayApi,
    onSuccess: (res, variables) => {
      const { orderId, requiresGateway } = res?.data?.data ?? {};
      if (requiresGateway) {
        // TODO: انتقال به درگاه پرداخت (IPG) برای پرداخت قسط
        // بعد از پرداخت، درگاه با orderId و type=installment تو کوئری برمی‌گرده و کنترلر رسید قسط رو باز می‌کنه
        return;
      }
      if (variables.method === TOKEN_METHOD) {
        // پرداخت با توکن، موجودی توکن رو کم می‌کنه؛ فعلاً سرویس دارایی دوباره گرفته میشه
        queryClient.refetchQueries({
          queryKey: ["diamond-token-asset", userInfo?.mobileNumber],
        });
      }
      setData({ step: 9, prevStep: 8, orderId });
    },
  });

  const info = data?.data?.data;

  const handleBack = () => {
    setData({ step: prevStep ?? 7 });
  };

  const handlePay = () => {
    payInstallment({ installmentId, method: selectedMethod });
  };

  if (!installmentId || isPending || isError) {
    return (
      <RetryRequest
        isError={!installmentId || isError}
        isPending={!!installmentId && isPending}
        onRetry={refetch}
        onBack={handleBack}
      />
    );
  }

  const ways = info.methods.map((method) => ({
    id: method,
    value: method,
    title: PAYMENT_METHOD_TITLES[method],
  }));

  const rows = [
    {
      tone: "blue",
      label: config.payContractLabel,
      value: digitsEnToFa(info.contractNumber),
    },
    {
      label: config.payInstallmentNumber,
      value: digitsEnToFa(String(info.installmentNumber)),
    },
    {
      label: config.payTokenAmount,
      value: formatDecimal(info.payableTokenAmount),
    },
  ];

  return (
    <>
      <HeaderBar title={config.payTitle} onClickRightIcon={handleBack} />
      <Box sx={classes.container}>
        <Box sx={classes.content}>
          <Box sx={classes.payableBox}>
            <Typography sx={classes.payableLabel}>
              {config.payableAmountLabel}
            </Typography>
            <Typography sx={classes.cardTitle}>
              {`${formatNumber(info.amount)} ${config.rialUnit}`}
            </Typography>
          </Box>
          <Box sx={classes.infoBox}>
            <DetailList rows={rows} />
          </Box>
          <PaymentMethod
            ways={ways}
            value={selectedMethod}
            onChange={setSelectedMethod}
          />
        </Box>
        <Box sx={classes.actionBar}>
          <TwinInlineButton
            showPrimary
            showSecondary
            loading={isPaying}
            disabled={!selectedMethod || isPaying}
            titleButton={config.payConfirm}
            onPrimaryClick={handlePay}
            onSecondaryClick={handleBack}
            titleButtonSecondary={config.payBack}
          />
        </Box>
      </Box>
    </>
  );
};

export default DiamondInstallmentPay;
