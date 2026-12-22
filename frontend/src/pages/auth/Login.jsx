import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { sendOTP, verifyOTP } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const [step, setStep] = useState(1); // 1 = email, 2 = OTP
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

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
      setCooldown(60);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to send OTP";
      setError(msg);
      if (err.response?.status === 429) {
        const match = msg.match(/(\d+)s/);
        if (match) setCooldown(parseInt(match[1], 10));
        setStep(2);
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
      navigate(location.state?.from || "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  const changeEmail = () => {
    setStep(1);
    setOtp("");
    setError("");
    setMessage("");
  };

  return (
    <div className="auth-page">
      <form onSubmit={step === 1 ? handleSendOTP : handleVerifyOTP} className="card auth-card">
        <div className="auth-logo">🚀</div>
        <h2>Welcome back</h2>
        <p className="auth-sub">Login to your AI career assistant</p>

        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}

        {step === 1 && (
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="auth-input"
            required
          />
        )}

        {step === 2 && (
          <>
            <p className="auth-sub">OTP sent to {email}</p>
            <input
              name="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="auth-input"
              maxLength={6}
              required
            />
          </>
        )}

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? "Please wait..." : step === 1 ? "Send OTP" : "Verify & Login"}
        </button>

        {step === 2 && (
          <>
            <p className={`auth-link ${cooldown > 0 ? "disabled" : ""}`} onClick={handleResendOTP}>
              {cooldown > 0 ? `Resend OTP in ${cooldown}s` : "Resend OTP"}
            </p>
            <p className="auth-link" onClick={changeEmail}>Change email</p>
          </>
        )}

        <p className="auth-footer">
          Don't have an account? <Link to="/signup" state={location.state}>Sign Up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;