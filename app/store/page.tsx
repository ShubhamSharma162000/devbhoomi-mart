"use client";

import ProductCard from "./productCard";

export default function HomePage() {
  const handleAddToCart = () => {
    console.log("Added to cart");
  };

  const handleBuyNow = () => {
    console.log("Buy now clicked");
  };

  return (
    <div style={{ display: "flex", margin: "20px", flexWrap: "wrap" }}>
      <ProductCard
        name="Wireless Headphones"
        description="High quality sound, noise cancelling"
        price={2999}
        oldPrice={3999}
        image="https://source.unsplash.com/random/300x200?headphones"
        rating={4.5}
        reviews={123}
        badge="Sale"
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />
      <ProductCard
        name="Smart Watch"
        description="Track your fitness and notifications"
        price={4999}
        rating={4}
        reviews={87}
        badge="New"
        image="https://source.unsplash.com/random/300x200?smartwatch"
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />
    </div>
  );
}
