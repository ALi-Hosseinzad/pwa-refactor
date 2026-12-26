import WarningDrawer from "components/WarningModal/WarningDrawer";
import { useEffect } from "react";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import OnboardingDrawer from "./components/OnboardingDrawer";
import SharePurchaseHome from "./steps/SharePurchaseHome";
import SharePurchaseDetails from "./steps/SharePurchaseDetails";
import SharePurchaseContract from "./steps/SharePurchaseContract";
import SharePurchaseSignature from "./steps/SharePurchaseSignature";
import SharePurchaseReceipt from "./steps/SharePurchaseReceipt";

const SharePurchase = () => {
  const {
    step, onboardingOpen, warning, setData, resetData,
  } = useSharePurchaseStore();

  useEffect(() => () => resetData(), [resetData]);

  const closeWarning = () => setData({ warning: "" });
  const closeOnboarding = () =>
    setData({ onboardingOpen: false, onboardingSeen: true });

  return (
    <>
      {(step === "home" || step === "details") && (
        <div hidden={step === "details"}>
          <SharePurchaseHome />
        </div>
      )}
      {step === "details" && <SharePurchaseDetails />}
      {step === "contract" && <SharePurchaseContract />}
      {step === "signature" && <SharePurchaseSignature />}
      {step === "receipt" && <SharePurchaseReceipt />}

      <OnboardingDrawer open={onboardingOpen} onClose={closeOnboarding} />
      <WarningDrawer
        open={Boolean(warning)}
        text={warning}
        titleButton="متوجه شدم"
        onClose={closeWarning}
        onSubmit={closeWarning}
      />
    </>
  );
};

export default SharePurchase;
