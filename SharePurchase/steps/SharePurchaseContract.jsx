import Box from "@mui/material/Box";
import { useMutation } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import { useState } from "react";
import BottomActionCard from "@/components/BottomActions/BottomActionCard";
import useSharePurchaseStore from "@/stores/sharePurchase.store";
import ContractBody from "../components/ContractBody";
import SignatureGuideDrawer from "../components/SignatureGuideDrawer";
import {
  getSharePurchaseContractApi,
  getSharePurchaseDownloadApi,
} from "../constants/mockServices";
import usePurchaseQuery from "../hooks/usePurchaseQuery";
import SharePurchaseStyle from "../styles/SharePurchase.style";

const SharePurchaseContract = () => {
  const { classes } = SharePurchaseStyle();
  const { requestId, setData } = useSharePurchaseStore();
  const [guideOpen, setGuideOpen] = useState(false);
  const { data, isPending, isError, refetch } = usePurchaseQuery(
    ["contract", requestId],
    () => getSharePurchaseContractApi({ requestId }),
  );
  const { mutate: download, isPending: downloading } = useMutation({
    mutationFn: getSharePurchaseDownloadApi,
  });

  const handleClick = () => {
    if (!data.signed) {
      setGuideOpen(true);
      return;
    }
    const target = window.open("about:blank", "_blank");
    if (target) target.opener = null;
    download({ requestId }, {
      onSuccess: ({ data: { data: result } }) => {
        const url = new URL(result.url);
        if (!["https:", "http:", "blob:"].includes(url.protocol)) {
          target?.close();
          return;
        }
        if (target) target.location.replace(url.href);
        else window.open(url.href, "_blank", "noopener,noreferrer");
        if (url.protocol === "blob:") {
          setTimeout(() => URL.revokeObjectURL(url.href), 60000);
        }
      },
      onError: () => target?.close(),
    });
  };

  const back = () => setData({ step: "home" });
  return (
    <>
      <HeaderBar title="قرارداد اعتبار سهام وامید" onClickRightIcon={back} />
      {isPending || isError || !data ? (
        <RetryRequest
          isPending={isPending}
          isError={isError || (!isPending && !data)}
          onRetry={refetch}
          onBack={back}
        />
      ) : (
        <>
          <Box sx={classes.container}>
            <Box sx={classes.content}>
              <ContractBody content={data.content} />
            </Box>
            <BottomActionCard>
              <PrimaryButton
                sx={{ marginBottom: 0 }}
                fullWidth
                loading={downloading}
                titleButton={
                  data.signed ? "دانلود قرارداد" : "پذیرش و امضای قرارداد"
                }
                onPrimaryClick={handleClick}
              />
            </BottomActionCard>
          </Box>
          <SignatureGuideDrawer open={guideOpen} onClose={() => setGuideOpen(false)} />
        </>
      )}
    </>
  );
};

export default SharePurchaseContract;
