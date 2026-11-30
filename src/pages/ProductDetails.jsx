
import { useProduct } from "../hooks/useProduct"

function ProductDetails({ productId, onBack }) {
  const {
    data,
    error,
    isPending,
    isError,
  } = useProduct(productId)

  if (isPending) {
    return (
      <main className="details-container">
        <p className="loading">Loading product details...</p>
      </main>
    )
  }

  if (isError) {
    return (
      <main className="details-container">
        <button className="back-button" onClick={onBack}>
          ← Back to Products
        </button>
        <p className="error">{error?.message}</p>
      </main>
    )
  }

  if (!data) return null

  return (
    <main className="details-container">
      <button className="back-button" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="details-card">
        <div className="details-image">
          <img src={data.thumbnail} alt={data.title} />
        </div>

        <div className="details-info">
          <span className="category">{data.category}</span>

          <h1>{data.title}</h1>

          <p className="details-description">
            {data.description}
          </p>

          <h2 className="details-price">${data.price}</h2>

          <div className="details-specifications">
            <p>
              <strong>Brand:</strong> {data.brand || "Not available"}
            </p>

            <p>
              <strong>Rating:</strong> ⭐ {data.rating}
            </p>

            <p>
              <strong>Stock:</strong> {data.stock} available
            </p>

            <p>
              <strong>Availability:</strong> {data.availabilityStatus}
            </p>

            <p>
              <strong>Warranty:</strong> {data.warrantyInformation}
            </p>

            <p>
              <strong>Shipping:</strong> {data.shippingInformation}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ProductDetails
