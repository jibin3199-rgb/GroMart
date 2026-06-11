function ProductCard({
  product,
  addToCart,
}) {
  return (
    <div className="product-card">
        <div
  style={{
    background: "#e8f5e9",
    padding: "5px",
    borderRadius: "8px",
    marginBottom: "10px",
  }}
>
  ⚡ Delivery in 10 mins
</div>
      <img
        src={product.image}
        alt={product.name}
      />
      <span
  style={{
    background: "#fff3cd",
    padding: "4px 8px",
    borderRadius: "8px",
    fontSize: "12px",
  }}
>
  Best Seller
</span>
      <h3>{product.name}</h3>
       <p>⭐ {product.rating}</p>

      <p>₹{product.price}</p>

      <button
        onClick={() =>
          addToCart(product)
        }
      >
        ADD
      </button>
    </div>
  );
}

export default ProductCard;