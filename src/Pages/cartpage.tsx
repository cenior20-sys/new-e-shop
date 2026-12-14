// Link to move
import { Link } from "react-router-dom";
// Hook to see cart
import { useCart } from "../context/CartContext";
export default function CartPage() {
  // Get cart and remove function
  const { cart, removeFromCart } = useCart();
  // Calculate total price
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  // If cart empty, show this
  if (cart.length === 0) return <h2 style={{ textAlign: "center", marginTop: 100 }}>Your cart is empty</h2>;
  return (
    <div style={{ maxWidth: 700, margin: "20px auto", padding: 20,marginTop:100 ,  background:"url(./src/images/image-plain.png)" ,backgroundRepeat:"no-repeat",objectFit:"cover",backgroundSize:"cover"}}>
      <h2>Your Cart</h2>
      {/* Loop cart items */}
      {cart.map((item) => (
        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", background: "white", padding: 12, marginBottom: 10,marginTop: 10, borderRadius: 8 }}>
          <img src={item.image} alt={item.name} style={{width:70,height:70,objectFit:"cover",borderRadius:10}}/>
          {/* Name and qty */}
          <span>{item.name} x {item.qty}</span>
          {/* Price for this item */}
          <span>₦{item.price * item.qty}</span>
          {/* Remove button */}
          <button onClick={() => removeFromCart(item.id)} style={{borderRadius:"10px",padding:'5px',height:'35px',width:'70px'}}>Remove</button>
        </div>
      ))}
      {/* Total */}
      <h3>Total: ₦{total}</h3>
      {/* Go to checkout */}
      <Link to="/checkout"><button style={{ padding: 12, background: "#ff8fab", color: "white", border: "none", borderRadius: 8, width: "100%" }}>Go to Checkout</button></Link>
    </div>
  );
}