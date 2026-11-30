import { useQuery, useQueryClient } from "@tanstack/react-query"
import { fetchProduct } from "../api/products"

export function useProduct(id) {
  const queryClient = useQueryClient()

  const getCachedProduct = () => {
    const cachedQueries = queryClient.getQueriesData({
      queryKey: ["products"],
    })

    for (const [queryKey, data] of cachedQueries) {
      const product = data?.products?.find(
        (item) => String(item.id) === String(id)
      )

      if (product) {
        const queryState = queryClient.getQueryState(queryKey)

        return {
          product,
          updatedAt: queryState?.dataUpdatedAt,
        }
      }
    }

    return undefined
  }

  return useQuery({
    queryKey: ["products", "detail", id],

    queryFn: ({ signal }) => fetchProduct(id, { signal }),

    enabled: Boolean(id),

    initialData: () => getCachedProduct()?.product,

    initialDataUpdatedAt: () => getCachedProduct()?.updatedAt,
  })
}