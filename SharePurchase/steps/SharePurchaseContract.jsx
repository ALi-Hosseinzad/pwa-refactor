import Box from "@mui/material/Box";
import { useMutation } from "@tanstack/react-query";
import PrimaryButton from "components/Buttons/PrimaryButton";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import { useEffect, useRef, useState } from "react";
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
  const [pinned, setPinned] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const scrollBox = useRef(null);
  const action = useRef(null);
  const { data, isPending, isError, refetch } = usePurchaseQuery(
    ["contract", requestId],
    () => getSharePurchaseContractApi({ requestId }),
  );
  const { mutate: download, isPending: downloading } = useMutation({
    mutationFn: getSharePurchaseDownloadApi,
  });

  useEffect(() => {
    if (!data || !action.current || pinned) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPinned(true);
        observer.disconnect();
      }
    }, { root: scrollBox.current });
    observer.observe(action.current);
    return () => observer.disconnect();
  }, [data, pinned]);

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
  if (isError || !data) {
    return <RetryRequest isPending={isPending} isError={isError} onRetry={refetch} onBack={back} />;
  }

  return (
    <>
      <HeaderBar title="قرارداد اعتبار سهام وامید" onClickRightIcon={back} />
      <Box sx={classes.container}>
        <Box ref={scrollBox} sx={classes.content}>
          <ContractBody content={data.content} />
          <Box sx={classes.actionSpace}>
            <Box ref={action} sx={pinned ? classes.pinned : classes.contractAction}>
              <PrimaryButton
                fullWidth
                loading={downloading}
                titleButton={data.signed ? "دانلود قرارداد" : "پذیرش و امضای قرارداد"}
                onPrimaryClick={handleClick}
              />
            </Box>
          </Box>
        </Box>
      </Box>
      <SignatureGuideDrawer open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
};

export default SharePurchaseContract;
