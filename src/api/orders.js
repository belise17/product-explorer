
const orderStatuses = [
  "pending",
  "processing",
  "shipped",
  "delivered",
]

const orderCounters = new Map()

export async function fetchFakeOrderStatus(orderId) {
  const currentCount = orderCounters.get(orderId) ?? 0

  const statusIndex = Math.min(
    currentCount,
    orderStatuses.length - 1
  )

  const status = orderStatuses[statusIndex]

  orderCounters.set(orderId, currentCount + 1)

  return {
    orderId,
    status,
    updatedAt: new Date().toISOString(),
  }
}
