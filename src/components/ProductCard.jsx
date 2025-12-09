import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card-img" />
      <h3 className="card-title">{product.name}</h3>
      <p className="card-category">{product.category}</p>
      <p className="card-price">₹ {product.price}</p>
      <div className="card-actions">
        <button
          onClick={() => addToCart(product)}
          className="btn-primary"
        >
          Add to Cart
        </button>
        <Link to={`/products/${product.id}`} className="btn-outline">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
