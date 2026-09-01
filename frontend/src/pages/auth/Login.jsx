import { useState, useEffect } from "react";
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
  const [cooldown, setCooldown] = useState(0);
  const navigate = useNavigate();
  const { login } = useAuth();

  // Cooldown timer countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const requestOTP = async (targetEmail) => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const data = await sendOTP(targetEmail);
      setMessage(data.message || "OTP sent to your email");
      setStep(2);
      setCooldown(60); // 60 sec before allowing resend
    } catch (err) {
      const status = err.response?.status;
      const msg = err.response?.data?.message || "Failed to send OTP";
      setError(msg);
      // Agar backend ne "already sent, wait Xs" bola hai, cooldown ko us hisaab se set karo
      if (status === 429) {
        const match = msg.match(/(\d+)s/);
        if (match) setCooldown(parseInt(match[1], 10));
        setStep(2); // OTP already bheja hua hai, user OTP daal sake
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSendOTP = (e) => {
    e.preventDefault();
    requestOTP(email);
  };

  const handleResendOTP = () => {
    if (cooldown > 0) return;
    requestOTP(email);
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
          <>
            <p
              style={{
                fontSize: "12px",
                marginTop: "10px",
                textAlign: "center",
                color: cooldown > 0 ? "#6b7280" : "#6366f1",
                cursor: cooldown > 0 ? "not-allowed" : "pointer",
              }}
              onClick={handleResendOTP}
            >
              {cooldown > 0 ? `Resend OTP in ${cooldown}s` : "Resend OTP"}
            </p>
            <p
              style={{ fontSize: "12px", marginTop: "6px", textAlign: "center", color: "#6366f1", cursor: "pointer" }}
              onClick={() => {
                setStep(1);
                setOtp("");
                setError("");
                setMessage("");
              }}
            >
              Change email
            </p>
          </>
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