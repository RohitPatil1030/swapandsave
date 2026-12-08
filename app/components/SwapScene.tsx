"use client";

import { useEffect, useState } from "react";
import { products, type Product } from "./marketplace-data";

const ROTATION_INTERVAL = 5000;

export default function SwapScene({
  theme,
  onProductSelect,
}: {
  theme: string;
  onProductSelect: (product: Product) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const product = products[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % products.length);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + products.length) % products.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % products.length);
  };

  return (
    <section
      className="swap-scene dashboard-swap-scene product-showcase"
      data-scene-theme={theme}
      aria-label="Featured products"
      aria-roledescription="carousel"
    >
      <p className="swap-scene-kicker">FEATURED FINDS</p>
      <div className="showcase-content" aria-live={isPaused ? "polite" : "off"}>
        <div className="showcase-image-wrap">
          <div
            className="showcase-image"
            style={{ backgroundImage: `url("${product.image}")` }}
            role="img"
            aria-label={product.name}
          />
          <span className="showcase-condition">{product.condition}</span>
        </div>
        <div className="showcase-details" key={product.name}>
          <p className="showcase-category">{product.category} · COMMUNITY LISTING</p>
          <h2>{product.name}</h2>
          <p className="showcase-price">
            INR {product.price.toLocaleString("en-IN")}
          </p>
          <dl className="showcase-meta">
            <div>
              <dt>Listed by</dt>
              <dd>{product.seller}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{product.location}</dd>
            </div>
          </dl>
          <p className="showcase-message">A good find, ready for its next chapter.</p>
          <button
            className="showcase-view-product"
            type="button"
            onClick={() => onProductSelect(product)}
          >
            View product details <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div className="showcase-controls" aria-label="Featured product controls">
        <button type="button" onClick={showPrevious} aria-label="Previous product">
          ←
        </button>
        <span className="showcase-count">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(products.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? "Resume product rotation" : "Pause product rotation"}
          aria-pressed={isPaused}
        >
          {isPaused ? "▶" : "Ⅱ"}
        </button>
        <button type="button" onClick={showNext} aria-label="Next product">
          →
        </button>
      </div>
    </section>
  );
}
