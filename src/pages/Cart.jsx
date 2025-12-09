import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

function Cart() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <h1>Your Cart is Empty</h1>
        <Link to="/products" className="btn-primary">
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Your Cart</h1>
      <div className="cart-container">
        <div className="cart-list">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div className="cart-summary">
          <h2>Summary</h2>
          <p>Subtotal: ₹ {cartTotal}</p>
          <p>Shipping: ₹ 0</p>
          <p className="summary-total">Total: ₹ {cartTotal}</p>
          <button
            className="btn-primary full"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
          <button className="btn-outline full" onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
