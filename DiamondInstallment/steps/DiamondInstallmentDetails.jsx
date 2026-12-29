import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import { useQuery } from "@tanstack/react-query";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import { useState } from "react";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import {
  getDiamondInstallmentDetailApi,
  getDiamondInstallmentListApi,
} from "../constants/mockServices";
import { formatNumber, formatPercent } from "@/utils/helperFunctions";
import { CONTRACT_STATUS_TITLES } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DetailList from "../components/DetailList";
import FilterChips from "../components/FilterChips";
import HistoryEmptyState from "../components/HistoryEmptyState";
import DiamondInstallmentItemCard from "../components/DiamondInstallmentItemCard";
import ProgressRing from "../components/ProgressRing";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

const FILTERS = [
  { value: "unpaid", title: "پرداخت نشده" },
  { value: "paid", title: "پرداخت شده" },
  { value: "all", title: "همه" },
];

const BADGE_TONE = { overdue: "danger", unsettled: "info", settled: "success" };

const DiamondInstallmentDetails = () => {
  const { classes } = DiamondInstallmentStyle();
  const { contractId, setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();
  const [status, setStatus] = useState("all");

  const {
    data: detailData,
    refetch,
    isError,
    isPending,
  } = useQuery({
    queryKey: ["installment-detail", contractId],
    queryFn: () => getDiamondInstallmentDetailApi({ contractId }),
    refetchOnWindowFocus: false,
  });

  const { data: listData, isPending: isListPending } = useQuery({
    queryKey: ["installment-list", contractId, status],
    queryFn: () => getDiamondInstallmentListApi({ contractId, status }),
    refetchOnWindowFocus: false,
  });

  const detail = detailData?.data?.data;
  const installments = listData?.data?.data ?? [];

  const handleBack = () => {
    setData({ step: 6 });
  };

  // فقط شناسه‌ی قسط سررسید به صفحه‌ی پرداخت داده میشه؛ اطلاعات قسط اون‌جا از سرویس گرفته میشه
  const handlePay = (installment) => {
    setData({ step: 8, prevStep: 7, installmentId: installment.installmentId });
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
    { label: config.detailsLoanType, value: config.loanType },
    { label: config.detailsCollateral, value: config.collateral },
    { tone: "blue", label: config.feeLabel, value: formatPercent(detail.feePercent) },
    { label: config.detailsPenalty, value: formatPercent(detail.penaltyPercent) },
    {
      tone: "blue",
      label: config.detailsLoanAmount,
      value: `${formatNumber(detail.loanAmount)} ${config.rialUnit}`,
    },
    {
      tone: "danger",
      label: config.detailsUnpaidDebt,
      value: `${formatNumber(detail.unpaidDebt)} ${config.rialUnit}`,
    },
  ];

  return (
    <>
      <HeaderBar title={config.detailsTitle} onClickRightIcon={handleBack} />
      <Box sx={classes.container}>
        <Box sx={classes.content}>
          <Box sx={classes.summaryCard}>
            <Box sx={classes.summaryHeader}>
              <Typography sx={classes.cardTitle}>
                {`${config.detailsContractLabel}: ${digitsEnToFa(detail.contractNumber)}`}
              </Typography>
              <Typography
                sx={classes.badge(BADGE_TONE[detail.status] ?? "neutral")}
              >
                {CONTRACT_STATUS_TITLES[detail.status]}
              </Typography>
            </Box>
            <Box sx={classes.ringsRow}>
              <ProgressRing
                caption={config.detailsInstallmentCount}
                value={(detail.paidInstallments / detail.installmentCount) * 100}
                label={`${digitsEnToFa(String(detail.paidInstallments))} از ${digitsEnToFa(String(detail.installmentCount))}`}
              />
              <ProgressRing
                caption={config.detailsPaidPercent}
                value={detail.paidPercent}
                label={formatPercent(detail.paidPercent)}
              />
            </Box>
            <DetailList rows={rows} />
          </Box>
          <Typography sx={classes.cardTitle}>
            {config.installmentListTitle}
          </Typography>
          <FilterChips value={status} options={FILTERS} onChange={setStatus} />
          {isListPending && (
            <Skeleton variant="rounded" sx={classes.historySkeleton} />
          )}
          {!isListPending && !installments.length && <HistoryEmptyState />}
          <Box sx={classes.historyList}>
            {installments.map((installment) => (
              <DiamondInstallmentItemCard
                key={installment.installmentId}
                installment={installment}
                onPay={handlePay}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default DiamondInstallmentDetails;
