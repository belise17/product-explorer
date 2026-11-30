
import { queryOptions } from "@tanstack/react-query"
import {
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
  fetchProduct,
} from "../api/products"

import { queryKeys } from "./queryKeys"
import { queryConfig } from "./queryConfig"

export function productsQueryOptions({
  category = "",
  query = "",
  limit = 12,
  skip = 0,
} = {}) {
  return queryOptions({
    queryKey: queryKeys.products.list({
      category,
      query,
      limit,
      skip,
    }),

    queryFn: ({ signal }) => {
      if (query.trim()) {
        return searchProducts(query, { limit, skip, signal })
      }

      if (category) {
        return fetchProductsByCategory(category, {
          limit,
          skip,
          signal,
        })
      }

      return fetchProducts({ limit, skip, signal })
    },

    ...queryConfig.products,
  })
}

export function productQueryOptions(id) {
  return queryOptions({
    queryKey: queryKeys.products.detail(id),

    queryFn: ({ signal }) => fetchProduct(id, { signal }),

    ...queryConfig.productDetails,

    enabled: Boolean(id),
  })
}
