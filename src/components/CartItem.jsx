import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-img" />

      <div className="cart-info">
        <h4>{item.name}</h4>
        <p>Price: ₹ {item.price}</p>

        <div className="cart-controls">
          <label>
            Qty:
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item.id, parseInt(e.target.value) || 1)
              }
            />
          </label>

          <button
            className="btn-small btn-danger"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      </div>

      <div className="cart-subtotal">
        ₹ {item.price * item.quantity}
      </div>
    </div>
  );
}

export default CartItem;
