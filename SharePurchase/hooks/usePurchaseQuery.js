import { useQuery } from "@tanstack/react-query";

const usePurchaseQuery = (key, queryFn) => {
  const query = useQuery({
    queryKey: ["share-purchase", ...key],
    queryFn,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
    select: (response) => response.data.data,
  });

  return {
    data: query.isFetchedAfterMount ? query.data : undefined,
    isPending: query.isPending || (!query.isFetchedAfterMount && query.isFetching),
    isError: query.isError,
    refetch: query.refetch,
  };
};

export default usePurchaseQuery;
