import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page">
        <h2>Product not found</h2>
        <button onClick={() => navigate("/products")} className="btn-primary">
          Back to Products
        </button>
      </div>
    );
  }

  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <div className="page">
      <div className="product-details">
        <img src={product.image} alt={product.name} className="details-img" />
        <div className="details-info">
          <h1>{product.name}</h1>
          <p className="details-category">{product.category}</p>
          <p className="details-price">₹ {product.price}</p>
          <p>{product.description}</p>
          <button
            className="btn-primary"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2>Related Products</h2>
          <div className="grid">
            {related.map((p) => (
              <div key={p.id} className="card small">
                <img src={p.image} alt={p.name} className="card-img" />
                <h3>{p.name}</h3>
                <p>₹ {p.price}</p>
                <button
                  className="btn-outline"
                  onClick={() => navigate(`/products/${p.id}`)}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetails;
