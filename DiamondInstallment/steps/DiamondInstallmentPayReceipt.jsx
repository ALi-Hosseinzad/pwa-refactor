import { addCommas, digitsEnToFa } from "@persian-tools/persian-tools";
import { useQuery } from "@tanstack/react-query";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import TransactionReceipt from "@/components/TransactionReceipt/TransactionReceipt";
import { getOrderStatusBadge } from "@/pages/OnlineInvestment/CopperInvestment/copper.constants";
import { formatDecimal } from "@/utils/helperFunctions";
import { getDiamondInstallmentPayReceiptApi } from "../constants/mockServices";
import { PAYMENT_METHOD_TITLES } from "../constants/productConfig";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import { formatTimestamp } from "../utils/helperFunctions";

const DiamondInstallmentPayReceipt = () => {
  const { orderId, resetData, setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();

  const { data, refetch, isError, isPending } = useQuery({
    queryKey: ["diamond-installment-pay-receipt", orderId],
    queryFn: () => getDiamondInstallmentPayReceiptApi({ orderId }),
    enabled: !!orderId,
    refetchOnWindowFocus: false,
  });

  const receipt = data?.data?.data ?? {};
  const badge = getOrderStatusBadge(receipt.status ?? 1);
  const isSuccess = badge.kind === "success";

  const handleClose = () => {
    setData({ step: 6, prevStep: 9, orderId: null });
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

  // تعداد توکن فقط برای پرداخت توکنی میاد
  const rows = [
    { label: config.receiptAssetName, value: config.assetName },
    {
      label: config.receiptContract,
      value: digitsEnToFa(receipt.contractNumber ?? ""),
    },
    {
      label: config.payInstallmentNumber,
      value: digitsEnToFa(String(receipt.installmentNumber ?? "")),
    },
    {
      label: config.receiptPaymentMethod,
      value: PAYMENT_METHOD_TITLES[receipt.paymentMethod],
    },
    {
      label: config.receiptPaidTokens,
      value: receipt.tokenAmount
        ? `${formatDecimal(receipt.tokenAmount)} ${config.tokenUnit}`
        : "",
    },
    {
      label: config.receiptTrackingCode,
      value: digitsEnToFa(receipt.referenceNumber ?? ""),
    },
    { label: config.receiptDate, value: formatTimestamp(receipt.createdAt) },
  ].filter((item) => item.value);

  return (
    <TransactionReceipt
      rows={rows}
      onBack={handleClose}
      elementId="diamond-installment-pay-receipt"
      header={{
        kind: badge.kind,
        amount: receipt.amount ? addCommas(receipt.amount) : "",
        title: isSuccess ? config.receiptPaySuccess : config.receiptPayFail,
      }}
    />
  );
};

export default DiamondInstallmentPayReceipt;
