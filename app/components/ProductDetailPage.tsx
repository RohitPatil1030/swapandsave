import type { Product } from "./marketplace-data";

type ProductDetailPageProps = {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
};

export default function ProductDetailPage({
  product,
  onBack,
  onAddToCart,
  onBuyNow,
}: ProductDetailPageProps) {
  return (
    <section className="product-detail-page">
      <nav className="product-detail-breadcrumbs" aria-label="Breadcrumb">
        <button type="button" onClick={onBack}>Marketplace</button>
        <span aria-hidden="true">›</span>
        <span>{product.category}</span>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail-layout">
        <div className="product-detail-gallery">
          <div
            className="product-detail-photo"
            style={{ backgroundColor: product.color }}
          >
            <img src={product.image} alt={product.name} />
          </div>
          <p>Community listing photo</p>
        </div>

        <div className="product-detail-information">
          <p className="eyebrow">{product.category} · COMMUNITY LISTING</p>
          <h1>{product.name}</h1>
          <span className="product-detail-condition">{product.condition}</span>
          <p className="product-detail-description">
            This pre-loved {product.category.toLowerCase()} item is listed in{" "}
            {product.condition.toLowerCase()} condition and ready for its next
            owner.
          </p>

          <dl className="product-detail-facts">
            <div>
              <dt>Listed by</dt>
              <dd>{product.seller}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{product.location}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{product.category}</dd>
            </div>
          </dl>

          <div className="product-detail-seller">
            <span className="product-detail-seller-avatar" aria-hidden="true">
              {product.seller.slice(0, 1)}
            </span>
            <div>
              <strong>{product.seller}</strong>
              <span>SwapZone community seller</span>
            </div>
          </div>
        </div>

        <aside className="product-purchase-card" aria-label="Purchase options">
          <p className="product-purchase-label">LISTED PRICE</p>
          <p className="product-purchase-price">
            INR {product.price.toLocaleString("en-IN")}
          </p>
          <p className="product-purchase-availability">Available to buy</p>
          <p className="product-purchase-note">
            Coordinate the handoff with the seller in {product.location}.
          </p>
          <button
            className="dashboard-button product-purchase-button"
            type="button"
            onClick={() => onBuyNow(product)}
          >
            Buy now <span aria-hidden="true">→</span>
          </button>
          <button
            className="dashboard-button secondary product-purchase-button"
            type="button"
            onClick={() => onAddToCart(product)}
          >
            Add to cart
          </button>
          <p className="product-purchase-footnote">
            Checkout uses your SwapZone demo balance and payment flow.
          </p>
        </aside>
      </div>
    </section>
  );
}
