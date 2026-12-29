import { addCommas, digitsEnToFa } from "@persian-tools/persian-tools";
import { useQuery } from "@tanstack/react-query";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import TransactionReceipt from "@/components/TransactionReceipt/TransactionReceipt";
import { getOrderStatusBadge } from "@/pages/OnlineInvestment/CopperInvestment/copper.constants";
import { formatDecimal } from "@/utils/helperFunctions";
import { getDiamondInstallmentRequestReceiptApi } from "../constants/mockServices";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import { formatTimestamp } from "../utils/helperFunctions";

const DiamondInstallmentRequestReceipt = () => {
  const { orderId, resetData, setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();

  const { data, refetch, isError, isPending } = useQuery({
    queryKey: ["diamond-installment-request-receipt", orderId],
    queryFn: () => getDiamondInstallmentRequestReceiptApi({ orderId }),
    enabled: !!orderId,
    refetchOnWindowFocus: false,
  });

  const receipt = data?.data?.data ?? {};
  const badge = getOrderStatusBadge(receipt.status ?? 1);
  const isSuccess = badge.kind === "success";

  // بعد از رسید به تاریخچه میریم تا قرارداد جدید رو ببینه
  const handleClose = () => {
    setData({ step: 6, prevStep: 5, orderId: null });
  };

  if (!orderId || isPending || isError) {
    return (
      <>
        <HeaderBar title={config.receiptTitle} onClickRightIcon={handleClose} />
        <RetryRequest
          onRetry={refetch}
          onBack={resetData}
          isPending={!!orderId && isPending}
          isError={!orderId || isError}
        />
      </>
    );
  }

  const rows = [
    { label: config.receiptRequestType, value: config.requestType },
    { label: config.receiptDate, value: formatTimestamp(receipt.registeredAt) },
    {
      label: config.receiptContract,
      value: digitsEnToFa(receipt.contractNumber ?? ""),
    },
    {
      label: config.receiptTokenLabel,
      value: receipt.tokenAmount
        ? `${formatDecimal(receipt.tokenAmount)} ${config.tokenUnit}`
        : "",
    },
    {
      label: config.receiptAmountLabel,
      value: receipt.amount
        ? `${addCommas(receipt.amount)} ${config.rialUnit}`
        : "",
    },
    {
      label: config.receiptDescription,
      value: isSuccess ? config.receiptRequestDescription : "",
    },
  ].filter((item) => item.value);

  return (
    <TransactionReceipt
      rows={rows}
      onBack={handleClose}
      elementId="diamond-installment-request-receipt"
      header={{
        kind: badge.kind,
        amount: receipt.amount ? addCommas(receipt.amount) : "",
        title: isSuccess ? config.receiptSuccessTitle : config.receiptFailTitle,
      }}
    />
  );
};

export default DiamondInstallmentRequestReceipt;
