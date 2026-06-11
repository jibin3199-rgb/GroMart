import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  const groupedCart = {};

  cart.forEach((item) => {
    if (groupedCart[item._id || item.id]) {
      groupedCart[item._id || item.id].quantity++;
    } else {
      groupedCart[item._id || item.id] = {
        ...item,
        quantity: 1,
      };
    }
  });

  const increaseQuantity = (product) => {
    setCart([...cart, product]);
  };

  const decreaseQuantity = (product) => {
    const index = cart.findIndex(
      (item) =>
        (item._id || item.id) ===
        (product._id || product.id)
    );

    if (index === -1) return;

    const updatedCart = [...cart];
    updatedCart.splice(index, 1);

    setCart(updatedCart);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const fakeCheckout = () => {
    setCart([]);
    navigate("/success");
  };

  return (
    <div className="cart-page">
      <h1>🛒 Cart</h1>
      {cart.length === 0 && (
  <div
    style={{
      textAlign: "center",
      marginTop: "50px",
    }}
  >
    <h2>Your Cart Is Empty 🛒</h2>
  </div>
)}
      {Object.values(groupedCart).map(
        
        (item) => (
          <div
            key={item._id || item.id}
            className="cart-item"
          >
            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>

            <div>
              <button
                onClick={() =>
                  decreaseQuantity(item)
                }
              >
                -
              </button>

              <span
                style={{
                  margin: "0 10px",
                }}
              >
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQuantity(item)
                }
              >
                +
              </button>
            </div>
          </div>
        )
      )}

      <h2>Total: ₹{total}</h2>

      <button
        className="checkout-btn"
        onClick={fakeCheckout}
      >
        Proceed To Checkout
      </button>
    </div>
  );
}

export default Cart;