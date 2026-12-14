import { useNavigate } from "react-router-dom";

export default function AdminPage() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin");

  // If no be admin, block am
  if (isAdmin !== "true") {
    return (
      <div style={{ textAlign: "center",marginTop:100}}>
        <h2>You no get access</h2>
        <p>Only admin fit see orders.</p>
        <button onClick={() => navigate("/login")} style={{ padding: 10, background: "#ff8fab", color: "white", border: "none", borderRadius: 8 }}>Go to Login</button>
      </div>
    );
  }

  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAdmin");
    navigate("/login");
  };

  if (orders.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop:140}}>
        <h2>Admin - No orders yet</h2>
        <p>You are logged in as admin. Orders go show here when customer order.</p>
        <button onClick={logout}>Logout</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 700, margin: "20px auto", padding: 20 , marginTop:100     ,  background:"url(./src/images/image-plain.png)" ,backgroundRepeat:"no-repeat",objectFit:"cover",backgroundSize:"cover"}}>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop:70 }}>
        <h2>Admin - Orders ({orders.length})</h2>
        <button onClick={logout} style={{ background: "black", color: "white", border: "none", padding: "8px 12px", borderRadius: 6 }}>Logout</button>
      </div>
      {orders.map((o: any) => (
        <div key={o.id} style={{ background: "white", padding: 15, borderRadius: 10, marginBottom: 15, marginTop: 20 }}>
          <b>{o.name} - {o.phone}</b><br />
          {o.address}<br />
          Delivery: {o.day} {o.time}<br />
          Total: ₦{o.total}<br />
          Items: {o.items.map((i: any) => `${i.name} x${i.qty}`).join(", ")}<br />
          <small>{o.date}</small>
        </div>
      ))}
    </div>
  );
}