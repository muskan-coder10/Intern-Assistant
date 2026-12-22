import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { signupUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await signupUser(form);
      login(data.user, data.token);
      navigate(location.state?.from || "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#0f1117" }}>
      <form onSubmit={handleSubmit} className="card" style={{ width: "320px" }}>
        <h2 style={{ marginBottom: "20px" }}>Sign Up</h2>
        {error && <p style={{ color: "#ef4444", fontSize: "13px", marginBottom: "10px" }}>{error}</p>}
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <button type="submit" style={buttonStyle}>Sign Up</button>
        <p style={{ fontSize: "13px", marginTop: "12px", textAlign: "center" }}>
          Already have an account? <Link to="/login" state={location.state} style={{ color: "#6366f1" }}>Login</Link>
        </p>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  background: "#0f1117",
  border: "1px solid #262a3b",
  borderRadius: "8px",
  color: "#fff",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#6366f1",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Signup;