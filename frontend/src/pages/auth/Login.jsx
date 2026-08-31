import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { sendOTP, verifyOTP } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const [step, setStep] = useState(1); // 1 = enter email, 2 = enter OTP
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const data = await sendOTP(email);
      setMessage(data.message || "OTP sent to your email");
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await verifyOTP(email, otp);
      login(data.user, data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#0f1117" }}>
      <form onSubmit={step === 1 ? handleSendOTP : handleVerifyOTP} className="card" style={{ width: "320px" }}>
        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        {error && <p style={{ color: "#ef4444", fontSize: "13px", marginBottom: "10px" }}>{error}</p>}
        {message && <p style={{ color: "#22c55e", fontSize: "13px", marginBottom: "10px" }}>{message}</p>}

        {step === 1 && (
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />
        )}

        {step === 2 && (
          <>
            <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "10px" }}>
              OTP sent to {email}
            </p>
            <input
              name="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={inputStyle}
              maxLength={6}
              required
            />
          </>
        )}

        <button type="submit" style={buttonStyle} disabled={loading}>
          {loading ? "Please wait..." : step === 1 ? "Send OTP" : "Verify & Login"}
        </button>

        {step === 2 && (
          <p
            style={{ fontSize: "12px", marginTop: "10px", textAlign: "center", color: "#6366f1", cursor: "pointer" }}
            onClick={() => setStep(1)}
          >
            Change email
          </p>
        )}

        <p style={{ fontSize: "13px", marginTop: "12px", textAlign: "center" }}>
          Don't have an account? <Link to="/signup" style={{ color: "#6366f1" }}>Sign Up</Link>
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

export default Login;