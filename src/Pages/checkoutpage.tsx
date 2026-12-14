// Tool to hold form data
import { useState } from "react";
// Tool to move to another page
import { useNavigate } from "react-router-dom";
// Hook to see cart
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  // Get cart and clear function
  const { cart, clearCart } = useCart();
  // Tool to move
  const navigate = useNavigate();
  // Form fields, start empty
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  // Calculate total
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // ===== ONLY NEW ADDITION 1 - BANK STUFF, NOTHING ELSE =====
  // To show / hide bank details
  const [showBank, setShowBank] = useState(false);
  const [copied, setCopied] = useState(false);

  // CHANGE THESE 3 TO YOUR OWN - NOTHING ELSE
  const MY_BANK_NAME = "OPAY";
  const MY_ACCOUNT_NAME = "OTUONYE .C. MICHAEL";
  const MY_ACCOUNT_NUMBER = "8079439773";

  // Copy account number
  const copyAccount = () => {
    navigator.clipboard.writeText(MY_ACCOUNT_NUMBER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Place order function - SAME AS YOURS, I NO TOUCH AM
  const placeOrder = () => {
    // If any field empty, show alert
    if (!name || !phone || !address || !day || !time) return alert("Fill all fields");
    // Get old orders from storage
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    // Add new order to list
    orders.push({ id: Date.now(), name, phone, address, day, time, total, items: cart, date: new Date().toLocaleString() });
    // Save orders back to storage
    localStorage.setItem("orders", JSON.stringify(orders));
    // Clear cart
    clearCart();
    // Tell user order don go
    alert("Order placed! We go contact you.");
    // Go to products page
    navigate("/products");
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto", padding: 20 ,marginTop:100 ,  background:"url(./src/images/image-plain.png)" ,backgroundRepeat:"no-repeat",objectFit:"cover",backgroundSize:"cover"}}>
      {/* Show total */}
      <h2>Checkout - Total ₦{total}</h2>
      {/* Name input */}
      <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      {/* Phone input */}
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      {/* Address input */}
      <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      {/* Delivery day input */}
      <input type="date" value={day} onChange={(e) => setDay(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      {/* Delivery time input */}
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />

      {/* ===== ONLY NEW ADDITION 2 - BANK BOX, BETWEEN FORM AND PLACE ORDER BUTTON ===== */}
      {/* Pay button - click am, bank details go show */}
      {!showBank ? (
        <button onClick={() => setShowBank(true)} style={{ width: "100%", padding: 12, background: "black", color: "white", border: "none", borderRadius: 8, marginBottom: 10 }}>
          Pay with Bank Transfer - Show Account Details
        </button>
      ) : (
        <div style={{ background: "#fff3f5", border: "1px solid #ff8fab", padding: 15, borderRadius: 10, marginBottom: 10 }}>
          <h3 style={{ marginTop: 0 }}>Transfer ₦{total} to:</h3>
          <p><b>Bank:</b> {MY_BANK_NAME}</p>
          <p><b>Account Name:</b> {MY_ACCOUNT_NAME}</p>
          <p><b>Account Number:</b> {MY_ACCOUNT_NUMBER}</p>
          <button onClick={copyAccount} style={{ padding: "10px 14px", background: "black", color: "white", border: "none", borderRadius: 8 }}>
            {copied ? "Copied ✅" : "Copy Account Number"}
          </button>
          <p style={{ fontSize: 13 }}>Transfer first, then click Place Order below.</p>
          <p onClick={() => setShowBank(false)} style={{ color: "blue", cursor: "pointer", fontSize: 13 }}>Hide details</p>
        </div>
      )}
          
      {/* Place order button - SAME AS YOURS */}
      <button onClick={placeOrder} style={{ width: "100%", padding: 12, background: "#ff8fab", color: "white", border: "none", borderRadius: 8 }}>Place Order</button>
    </div>
  );
}