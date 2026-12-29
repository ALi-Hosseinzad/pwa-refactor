import { useQuery } from "@tanstack/react-query";
import RetryRequest from "components/Retry/Retry";
import PropTypes from "prop-types";
import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useDiamondInstallmentStore from "@/stores/diamondInstallment.store";
import { clearReturnFlow } from "../DiamondTrading/utils/returnFlow";
import { getDiamondInstallmentHomeApi } from "./constants/mockServices";
import { PRODUCT_CONFIG, PRODUCT_TYPE } from "./constants/productConfig";
import { InstallmentConfigContext } from "./hooks/useInstallmentConfig";
import DiamondInstallmentConditions from "./steps/DiamondInstallmentConditions";
import DiamondInstallmentContract from "./steps/DiamondInstallmentContract";
import DiamondInstallmentDetails from "./steps/DiamondInstallmentDetails";
import DiamondInstallmentHistory from "./steps/DiamondInstallmentHistory";
import DiamondInstallmentNewRequest from "./steps/DiamondInstallmentNewRequest";
import DiamondInstallmentPay from "./steps/DiamondInstallmentPay";
import DiamondInstallmentPayReceipt from "./steps/DiamondInstallmentPayReceipt";
import DiamondInstallmentProfile from "./steps/DiamondInstallmentProfile";
import DiamondInstallmentRequestReceipt from "./steps/DiamondInstallmentRequestReceipt";

const RECEIPT_STEP_BY_TYPE = { installment: 9, request: 5 };

// کنترلر مشترک پیش‌خرید اقساطی و تسهیلات نقدی؛ productType و متن‌ها از روت میان
const DiamondInstallment = ({ productType }) => {
  const { step, setData, resetData } = useDiamondInstallmentStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const isResuming = searchParams.get("resume") === "conditions";

  const contextValue = useMemo(
    () => ({ productType, config: PRODUCT_CONFIG[productType] }),
    [productType],
  );

  // هر بار ورود به فلو از اول شروع میشه (بجز برگشت از خرید توکن) و موقع خروج دیتا پاک میشه
  useEffect(() => {
    if (!isResuming) {
      resetData();
      clearReturnFlow();
    }
    return () => resetData();
    // فقط موقع mount/unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // برگشت از خرید توکن: فقط استپ عوض میشه و سرویس شرایط دوباره کال میشه
  // شناسه‌ی درخواست از درخواست در انتظار صفحه‌ی اصلی گرفته میشه
  const {
    data: homeData,
    isError: isHomeError,
    refetch: refetchHome,
  } = useQuery({
    queryKey: ["diamond-installment-home", productType],
    queryFn: () => getDiamondInstallmentHomeApi({ productType }),
    enabled: isResuming,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });

  const pendingRequest = homeData?.data?.data?.pendingRequest;

  useEffect(() => {
    if (!isResuming || !homeData) {
      return;
    }
    if (pendingRequest) {
      setData({ requestId: pendingRequest.requestId, step: 3, prevStep: 1 });
    }
    searchParams.delete("resume");
    setSearchParams(searchParams, { replace: true });
  }, [isResuming, homeData, pendingRequest, searchParams, setSearchParams, setData]);

  // برگشت از درگاه پرداخت: orderId تو کوئری میاد و type مشخص می‌کنه رسید کدوم بخشه
  // type=installment (پرداخت قسط) | type=request (قسط اول بعد از امضای قرارداد؛ پیش‌فرض)
  useEffect(() => {
    const orderId = searchParams.get("orderId");
    if (!orderId) {
      return;
    }
    const type = searchParams.get("type");
    setData({
      orderId,
      step: RECEIPT_STEP_BY_TYPE[type] ?? RECEIPT_STEP_BY_TYPE.request,
    });
    searchParams.delete("orderId");
    searchParams.delete("type");
    setSearchParams(searchParams, { replace: true });
  }, [searchParams, setSearchParams, setData]);

  const renderStep = () => {
    switch (step) {
      case 2:
        return <DiamondInstallmentProfile />;
      case 3:
        return <DiamondInstallmentConditions />;
      case 4:
        return <DiamondInstallmentContract />;
      case 5:
        return <DiamondInstallmentRequestReceipt />;
      case 6:
        return <DiamondInstallmentHistory />;
      case 7:
        return <DiamondInstallmentDetails />;
      case 8:
        return <DiamondInstallmentPay />;
      case 9:
        return <DiamondInstallmentPayReceipt />;
      default:
        return <DiamondInstallmentNewRequest />;
    }
  };

  if (isResuming) {
    return (
      <RetryRequest
        isPending={!isHomeError}
        isError={isHomeError}
        onRetry={refetchHome}
        onBack={() => navigate(-1)}
      />
    );
  }

  return (
    <InstallmentConfigContext.Provider value={contextValue}>
      {renderStep()}
    </InstallmentConfigContext.Provider>
  );
};

DiamondInstallment.propTypes = {
  productType: PropTypes.oneOf(Object.values(PRODUCT_TYPE)).isRequired,
};

export default DiamondInstallment;
