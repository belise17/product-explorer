
export const queryKeys = {
  products: {
    all: ["products"],

    list: ({
      category = "",
      query = "",
      limit = 12,
      skip = 0,
    } = {}) => [
      "products",
      { category, query, limit, skip },
    ],

    detail: (id) => ["products", "detail", id],
  },
}
