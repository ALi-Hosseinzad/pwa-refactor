import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useMutation, useQuery } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import {
  getDiamondInstallmentHomeApi,
  postDiamondInstallmentCancelRequestApi,
  postDiamondInstallmentCreateRequestApi,
} from "../constants/mockServices";
import AmountSliderCard from "../components/AmountSliderCard";
import CompleteProfileSheet from "../../UserProfile/components/CompleteProfileSheet";
import InfoSheet from "../components/InfoSheet";
import DiamondInstallmentTabs from "../components/DiamondInstallmentTabs";
import LoanSummary from "../components/LoanSummary";
import PendingRequestCard from "../components/PendingRequestCard";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";
import { getStepByStage } from "../utils/helperFunctions";

const DiamondInstallmentNewRequest = () => {
  const { classes } = DiamondInstallmentStyle();
  const { setData } = useDiamondInstallmentStore();
  const { productType, config } = useInstallmentConfig();
  const navigate = useNavigate();

  // ایندکس پلن انتخابی؛ تا وقتی کاربر دست نزده پلن پیش‌فرض سرویس استفاده میشه
  const [sliderIndex, setSliderIndex] = useState(null);
  const [justCanceled, setJustCanceled] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [profileSheetOpen, setProfileSheetOpen] = useState(false);

  const {
    data: homeData,
    refetch,
    isError,
    isPending,
  } = useQuery({
    queryKey: ["diamond-installment-home", productType],
    queryFn: () => getDiamondInstallmentHomeApi({ productType }),
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });

  const home = homeData?.data?.data;
  const plans = home?.plans ?? [];
  const planIndex = sliderIndex ?? home?.defaultIndex ?? 0;
  const plan = plans[planIndex];

  const { mutate: createRequest, isPending: isCreating } = useMutation({
    mutationFn: postDiamondInstallmentCreateRequestApi,
    onSuccess: (res) => {
      const { requestId, nextStage } = res?.data?.data ?? {};
      setData({ requestId });
      if (nextStage === "profile") {
        setProfileSheetOpen(true);
        return;
      }
      setData({ step: getStepByStage(nextStage), prevStep: 1 });
    },
  });

  const { mutate: cancelRequest, isPending: isCanceling } = useMutation({
    mutationFn: postDiamondInstallmentCancelRequestApi,
    onSuccess: () => {
      setCancelOpen(false);
      setJustCanceled(true);
      refetch();
    },
  });

  const handleBack = () => {
    navigate(-1);
  };

  const handleChangeTab = (tab) => {
    if (tab === "history") {
      setData({ step: 6, prevStep: 1 });
    }
  };

  const handleSubmit = () => {
    createRequest({ productType, amount: plan.amount });
  };

  const handleContinue = () => {
    const { requestId, stage } = home.pendingRequest;
    setData({ requestId, step: getStepByStage(stage), prevStep: 1 });
  };

  const handleCancel = () => {
    cancelRequest({ requestId: home.pendingRequest.requestId, productType });
  };

  const handleCompleteProfile = () => {
    setProfileSheetOpen(false);
    setData({ step: 2, prevStep: 1 });
  };

  if (isPending || isError || !plans.length) {
    return (
      <RetryRequest
        isError={isError || !isPending}
        isPending={isPending}
        onRetry={refetch}
        onBack={handleBack}
      />
    );
  }

  const pendingRequest = home.pendingRequest;

  return (
    <>
      <HeaderBar title={config.title} onClickRightIcon={handleBack} />
      <DiamondInstallmentTabs value="new" onChange={handleChangeTab} />
      <Box sx={classes.container}>
        <Box sx={classes.content}>
          {pendingRequest ? (
            <>
              <Typography sx={classes.pageTitle}>
                {config.pendingPageTitle}
              </Typography>
              <PendingRequestCard
                request={pendingRequest}
                onContinue={handleContinue}
                onCancel={() => setCancelOpen(true)}
              />
            </>
          ) : (
            <>
              <AmountSliderCard
                plans={plans}
                index={planIndex}
                onChange={setSliderIndex}
              />
              <LoanSummary plan={plan} />
              {justCanceled && (
                <Box sx={classes.notice("success")}>
                  <Typography sx={classes.noticeText("success")}>
                    {config.canceledNotice}
                  </Typography>
                  <CloseRoundedIcon sx={classes.noticeIcon("success")} />
                </Box>
              )}
            </>
          )}
        </Box>
        {!pendingRequest && (
          <Box sx={classes.actionBar}>
            <PrimaryButton
              fullWidth
              loading={isCreating}
              disabled={isCreating}
              onPrimaryClick={handleSubmit}
              titleButton={
                justCanceled ? config.submitNewTitle : config.submitTitle
              }
            />
          </Box>
        )}
      </Box>
      <InfoSheet
        showIcon
        open={cancelOpen}
        loading={isCanceling}
        primaryTitle={config.cancelConfirmPrimary}
        secondaryTitle={config.cancelConfirmSecondary}
        onSecondary={handleCancel}
        onClose={() => setCancelOpen(false)}
        onPrimary={() => setCancelOpen(false)}
        text={config.cancelConfirmText}
      />
      <CompleteProfileSheet
        open={profileSheetOpen}
        onComplete={handleCompleteProfile}
        onClose={() => setProfileSheetOpen(false)}
        text={config.profileSheetText}
      />
    </>
  );
};

export default DiamondInstallmentNewRequest;
