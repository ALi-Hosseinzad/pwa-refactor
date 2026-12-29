import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import { useInfiniteQuery } from "@tanstack/react-query";
import HeaderBar from "components/headerBar/HeaderBar";
import RetryRequest from "components/Retry/Retry";
import useInfiniteScroll from "customHooks/useInfiniteScroll";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import { getDiamondInstallmentHistoryApi } from "../constants/mockServices";
import ContractHistoryCard from "../components/ContractHistoryCard";
import FilterChips from "../components/FilterChips";
import HistoryEmptyState from "../components/HistoryEmptyState";
import DiamondInstallmentTabs from "../components/DiamondInstallmentTabs";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import DiamondInstallmentStyle from "../styles/DiamondInstallment.style";

const PAGE_SIZE = 10;
const SKELETON_COUNT = 3;

const FILTERS = [
  { value: "unsettled", title: "تسویه نشده" },
  { value: "settled", title: "تسویه شده" },
  { value: "all", title: "همه" },
];

const DiamondInstallmentHistory = () => {
  const { classes } = DiamondInstallmentStyle();
  const { setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();
  const navigate = useNavigate();
  const [status, setStatus] = useState("all");

  const {
    data,
    refetch,
    isError,
    isPending,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["installment-history", status],
    queryFn: ({ pageParam = 1 }) =>
      getDiamondInstallmentHistoryApi({ pageNumber: pageParam, pageSize: PAGE_SIZE, status }),
    initialPageParam: 1,
    meta: { disableGlobalLoading: true },
    getNextPageParam: (lastPage) => lastPage?.nextPage ?? undefined,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 0,
    gcTime: 0,
  });

  const items = data?.pages.flatMap((page) => page.data) ?? [];

  const loadMoreRef = useInfiniteScroll({
    items,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  });

  const handleBack = () => {
    navigate(-1);
  };

  const handleChangeTab = (tab) => {
    if (tab === "new") {
      setData({ step: 1, prevStep: 6 });
    }
  };

  const handleNewRequest = () => {
    setData({ step: 1, prevStep: 6 });
  };

  const handleShowDetail = (contract) => {
    setData({ step: 7, prevStep: 6, contractId: contract.contractId });
  };

  const handlePay = (contract) => {
    setData({
      step: 8,
      prevStep: 6,
      contractId: contract.contractId,
      installmentId: contract.nextInstallmentId,
    });
  };

  if (isError && !data) {
    return (
      <RetryRequest
        isError
        isPending={false}
        onRetry={refetch}
        onBack={handleBack}
      />
    );
  }

  const showSkeleton = isPending || isFetchingNextPage;
  const isEmpty = !showSkeleton && !items.length;

  return (
    <>
      <HeaderBar title={config.title} onClickRightIcon={handleBack} />
      <DiamondInstallmentTabs value="history" onChange={handleChangeTab} />
      <Box sx={classes.container}>
        <Box sx={classes.content}>
          <FilterChips value={status} options={FILTERS} onChange={setStatus} />
          {isEmpty && (
            <HistoryEmptyState
              onNewRequest={status === "all" ? handleNewRequest : undefined}
            />
          )}
          <Box sx={classes.historyList}>
            {items.map((contract) => (
              <ContractHistoryCard
                key={contract.contractId}
                contract={contract}
                onPay={handlePay}
                onShowDetail={handleShowDetail}
              />
            ))}
            {showSkeleton &&
              Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <Skeleton
                  key={`skeleton-${index}`}
                  variant="rounded"
                  sx={classes.historySkeleton}
                />
              ))}
            <Box ref={loadMoreRef} />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default DiamondInstallmentHistory;
