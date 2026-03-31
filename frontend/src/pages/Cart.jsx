import { Link } from "react-router-dom";

function Cart({ cart = [], removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <h1>Shopping Cart</h1>
          <p>Your cart is empty.</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div>
          <h1>Shopping Cart</h1>
          <p>{cart.length} item(s) in your cart</p>
        </div>

        <Link to="/" className="continue-shopping-link">
          Continue Shopping
        </Link>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((game, i) => (
            <div key={`${game._id || game.title}-${i}`} className="cart-item">
              <div className="cart-item-image-wrap">
                <img
                  src={game.image}
                  alt={game.title}
                  className="cart-item-image"
                />
              </div>

              <div className="cart-item-info">
                <span className="cart-item-category">
                  {game.category || "Game"}
                </span>

                <h3>{game.title}</h3>

                <p className="cart-item-price">
                  {Number(game.price || 0).toLocaleString("vi-VN")}đ
                </p>
              </div>

              <div className="cart-item-actions">
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeFromCart(i)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Items</span>
            <span>{cart.length}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{total.toLocaleString("vi-VN")}đ</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-row total">
            <span>Total</span>
            <span>{total.toLocaleString("vi-VN")}đ</span>
          </div>

          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Cart;