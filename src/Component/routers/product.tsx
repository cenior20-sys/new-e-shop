// Import product list
import { products } from "../../data/products";
// Import cart hook
import { useCart } from "../../context/CartContext";
// Import style, you already get am
import "./router.css";

export default function Product() {
  // Get addToCart function
  const { addToCart } = useCart();
  return (
    // Grid to arrange cards 3-3
    <div className="products-page">
      {/* Loop all products, make one card for each */}
      {products.map((p) => (
        // One card, key is id
        <div key={p.id} className="product-grid">
          {/* Product picture */}
          <img src={p.image} alt={p.name} />
          {/* Product name */}
          <h3>{p.name}</h3>
          {/* Product price */}
          <p>₦{p.price}</p>
          {/* Button to add to cart */}
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}