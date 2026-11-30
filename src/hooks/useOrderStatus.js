import { useQuery } from "@tanstack/react-query"
import { fetchFakeOrderStatus } from "../api/orders"

export function useOrderStatus(orderId) {
  return useQuery({
    queryKey: ["orders", orderId, "status"],

    queryFn: () => fetchFakeOrderStatus(orderId),

    enabled: Boolean(orderId),

    staleTime: 0,

    refetchInterval: (query) => {
      return query.state.data?.status === "delivered"
        ? false
        : 5000
    },

    refetchIntervalInBackground: false,
  })
}