import { Box, Button, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import CustomDrawer from "components/Drawer/Drawer";
import OtpVerificationForm from "components/Forms/AuthForm/OtpVerificationForm";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomActionCard from "@/components/BottomActions/BottomActionCard";
import CustomCheckbox from "@/components/CustomCheckbox/CustomCheckbox";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import AmountSelector from "../components/AmountSelector";
import DepositCard from "../components/DepositCard";
import PurchaseCard from "../components/PurchaseCard";
import RequestCard from "../components/RequestCard";
import {
  getSharePurchaseHomeApi,
  postSharePurchaseOtpApi,
  postSharePurchaseVerifyApi,
} from "../constants/mockServices";
import usePurchaseQuery from "../hooks/usePurchaseQuery";
import SharePurchaseStyle from "../styles/SharePurchase.style";
import { price } from "../utils/helperFunctions";

const SharePurchaseHome = () => {
  const { classes } = SharePurchaseStyle();
  const { onboardingSeen, setData } = useSharePurchaseStore();
  const navigate = useNavigate();
  const [amount, setAmount] = useState(null);
  const [accepted, setAccepted] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [challengeId, setChallengeId] = useState(null);
  const {
    data: home,
    isPending,
    isError,
    refetch,
  } = usePurchaseQuery(["home"], getSharePurchaseHomeApi);

  useEffect(() => {
    if (home && onboardingSeen === null) {
      setData({
        onboardingSeen: home.onboardingSeen,
        onboardingOpen: home.onboardingSeen === false,
      });
    }
  }, [home, onboardingSeen, setData]);

  const { mutate: sendOtp, isPending: sending } = useMutation({
    mutationFn: postSharePurchaseOtpApi,
    onSuccess: ({ data: { data } }) => {
      if (data.warning) {
        setData({ warning: data.warning });
        return;
      }
      setChallengeId(data.challengeId);
    },
  });

  const { mutate: verify, isPending: verifying } = useMutation({
    mutationFn: postSharePurchaseVerifyApi,
    onSuccess: ({ data: { data } }) => {
      if (data.warning) {
        setData({ warning: data.warning });
        return;
      }
      setData({ step: "receipt", receiptId: data.receiptId });
    },
  });

  const back = () => navigate(-1);
  const { request, plans = [], deposit, rules } = home ?? {};
  const plan = plans.find((item) => item.amount === amount);
  const closeRules = () => setRulesOpen(false);
  const requestOtp = () => {
    if (plan && accepted && !sending && !verifying) {
      sendOtp({ amount });
    }
  };
  const openContract = () =>
    setData({ step: "contract", requestId: request.id });

  return (
    <>
      <HeaderBar
        title={request ? "سهام وامید" : "خرید سهام وامید"}
        onClickRightIcon={back}
      />
      {isPending || isError || !home ? (
        <RetryRequest
          isPending={isPending}
          isError={isError || (!isPending && !home)}
          onRetry={refetch}
          onBack={back}
        />
      ) : (
        <>
          <Box sx={classes.container}>
            <Box sx={classes.content}>
              <PurchaseCard home={home} />
              {request ? (
                <RequestCard request={request} />
              ) : (
                <Box sx={classes.panel}>
                  <Typography sx={classes.heading}>
                    مبلغ مورد نظر را انتخاب کنید
                  </Typography>
                  <AmountSelector
                    plans={plans}
                    value={amount}
                    onChange={setAmount}
                  />
                  {plan && (
                    <Box sx={classes.breakdown}>
                      <Box sx={classes.row}>
                        ۱۰٪ پیش

پرداخت <b>{price(plan.cash)}</b>
                      </Box>
                      <Box sx={classes.row}>
                        ۹۰٪ اقساط <b>{price(plan.installments)}</b>
                      </Box>
                    </Box>
                  )}
                  <DepositCard deposit={deposit} />
                </Box>
              )}
            </Box>
            {!request && (
              <BottomActionCard>
                <Box sx={classes.acceptance}>
                  <CustomCheckbox
                    successColor="#092A47"
                    // disabled={!activeDeposit}
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                  />
                  <Button onClick={() => setRulesOpen(true)}>
                    قوانین و مقررات
                  </Button>
                  را مطالعه کردم و می‌پذیرم
                </Box>
                <PrimaryButton
                  sx={{ marginBottom: 0 }}
                  fullWidth
                  titleButton="تأیید و ادامه"
                  loading={sending}
                  disabled={!accepted || !plan || sending || verifying}
                  onPrimaryClick={requestOtp}
                />
              </BottomActionCard>
            )}
            {["ready", "signed"].includes(request?.status) && (
              <BottomActionCard>
                <PrimaryButton
                  sx={{ marginBottom: 0 }}
                  fullWidth
                  titleButton={
                    request.status === "ready"
                      ? "مشاهده و امضای قرارداد"
                      : "مشاهده قرارداد امضاشده"
                  }
                  onPrimaryClick={openContract}
                />
              </BottomActionCard>
            )}
          </Box>
          <CustomDrawer
            open={rulesOpen}
            close={closeRules}
            wrapperStyle={{ height: "auto" }}
          >
            <Box sx={classes.sheet}>
              <Typography sx={classes.sheetTitle}>
                شرایط و قوانین ثبت درخواست سهام وامید
              </Typography>
              <Typography sx={classes.rules}>{rules}</Typography>
              <Button sx={classes.outline} onClick={closeRules}>
                بستن
              </Button>
            </Box>
          </CustomDrawer>
          {challengeId && (
            <OtpVerificationForm
              text
              title=""
              open
              loading={verifying}
              onCancel={() => {
                if (!verifying && !sending) {
                  setChallengeId(null);
                }
              }}
              onSubmitOtp={(otp) => {
                if (!sending && !verifying) {
                  verify({ challengeId, otp });
                }
              }}
              sendOtpAgain={requestOtp}
              autoSendOtp={false}
            />
          )}
        </>
      )}
    </>
  );
};

export default SharePurchaseHome;
