import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  // LOGIN
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // SIGNUP
  const [signName, setSignName] = useState("");
  const [signEmail, setSignEmail] = useState("");
  const [signPass, setSignPass] = useState("");

  // ===== PUT YOUR OWN ADMIN HERE =====
  const ADMIN_EMAIL = "admin@gmail.com"; // change to your own
  const ADMIN_PASSWORD = "admin123"; // change to your own

  const login = () => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanEmail || !cleanPass) return alert("Fill email and password");

    // Check admin - must match exactly
    if (cleanEmail === ADMIN_EMAIL.toLowerCase().trim() && cleanPass === ADMIN_PASSWORD.trim()) {
      localStorage.setItem("user", cleanEmail);
      localStorage.setItem("isAdmin", "true");
      // THIS MUST BE /admin - small letter, no space
      navigate("/admin");
    } else {
      localStorage.setItem("user", cleanEmail);
      localStorage.setItem("isAdmin", "false");
      navigate("/products");
    }
  };

  const signup = () => {
    if (!signName.trim() || !signEmail.trim() || !signPass.trim()) return alert("Fill all fields");
    alert("Account created for " + signName + "! Now login.");
    setIsLogin(true);
    setSignName(""); setSignEmail(""); setSignPass("");
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 20,height:350 ,color:"black",borderRadius:"15px",marginTop:100 ,  background:"url(./src/images/image-plain.png)" ,backgroundRepeat:"no-repeat",objectFit:"cover",backgroundSize:"cover" }}>
      {isLogin ? (
        <div>
          <h2 style={{color:"black"}}>Login</h2>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
          <button onClick={login} style={{ width: "100%", padding: 12, background: "#ff8fab", color: "white", border: "none", borderRadius: 8,marginBottom: 20 }}>Login</button> 
          <p style={{ textAlign: "center",color:'black' }}>Don't have an account? <span onClick={() => setIsLogin(false)} style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}>Sign Up</span></p>
        </div>
      ) : (
        <div>
          <h2 style={{color:"black"}}>Sign Up</h2>
          <input placeholder="Full Name" value={signName} onChange={(e) => setSignName(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
          <input placeholder="Email" value={signEmail} onChange={(e) => setSignEmail(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
          <input type="password" placeholder="Password" value={signPass} onChange={(e) => setSignPass(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
          <button onClick={signup} style={{ width: "100%", padding: 12, background: "#ff8fab", color: "white", border: "none", borderRadius: 8 }}>Sign Up</button>
          <p style={{ textAlign: "center" ,color:'black'}}>Already have an account? <span onClick={() => setIsLogin(true)} style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}>Login</span></p>
        </div>
      )}
    </div>
  );
}