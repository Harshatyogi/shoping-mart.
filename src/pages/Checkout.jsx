import { useState } from "react";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="page">
        <h1>Order Placed Successfully 🎉</h1>
        <p>Thank you for shopping with Shoping Mart.</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <h1>No items to checkout.</h1>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Checkout</h1>
      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2>Delivery Address</h2>
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="Address Line 1" required />
          <input type="text" placeholder="Address Line 2" />
          <input type="text" placeholder="City" required />
          <input type="text" placeholder="State" required />
          <input type="text" placeholder="Pincode" required />
          <input type="text" placeholder="Phone Number" required />

          <h2>Payment</h2>
          <select required>
            <option value="">Select Payment Method</option>
            <option>Cash on Delivery</option>
            <option>UPI (Dummy)</option>
            <option>Card (Dummy)</option>
          </select>

          <button type="submit" className="btn-primary full">
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                {item.name} x {item.quantity} = ₹{" "}
                {item.price * item.quantity}
              </li>
            ))}
          </ul>
          <p className="summary-total">Total: ₹ {cartTotal}</p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
