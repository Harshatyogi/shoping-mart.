import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const featured = products.slice(0, 4);
  const categories = ["Electronics", "Fashion", "Grocery"];

  return (
    <div className="page">
      <section className="hero">
        <div>
          <h1>Welcome to Shoping Mart</h1>
          <p>Your one-stop online store for everything you need.</p>
          <Link to="/products" className="btn-primary">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <div key={cat} className="category-card">
              <h3>{cat}</h3>
              <p>Explore latest {cat.toLowerCase()} products.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Featured Products</h2>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
