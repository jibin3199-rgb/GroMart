function Success() {
  const orderId =
    "ORD-" +
    Math.floor(
      100000 +
      Math.random() * 900000
    );

  return (
    <div className="success-page">
      <h1>🎉 Order Placed</h1>

      <h2>{orderId}</h2>

      <p>
        Your groceries are being
        packed.
      </p>

      <h3>
        Delivery in 10 Minutes ⚡
      </h3>
    </div>
  );
}

export default Success;