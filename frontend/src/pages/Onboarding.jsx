import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../services/resumeService";
import { useAuth } from "../context/AuthContext";

const BRANCHES = [
  "Computer Science (CSE)",
  "Information Technology (IT)",
  "Electronics & Communication (ECE)",
  "Electrical & Electronics (EEE)",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Other",
];

function Onboarding() {
  const [form, setForm] = useState({
    status: "",
    year: "",
    experience: "",
    branch: "",
    domain: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const updatedUser = await updateProfile(form);
      updateUser(updatedUser);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#0f1117", padding: "20px" }}>
      <form onSubmit={handleSubmit} className="card" style={{ width: "440px" }}>
        <h2 style={{ marginBottom: "6px" }}>Welcome, {user?.name} 👋</h2>
        <p style={{ color: "#a1a1aa", fontSize: "13px", marginBottom: "24px" }}>
          Let's set up your profile to personalize your dashboard.
        </p>
        {error && <p style={{ color: "#ef4444", fontSize: "13px", marginBottom: "10px" }}>{error}</p>}

        <label style={labelStyle}>I am a</label>
        <select name="status" value={form.status} onChange={handleChange} style={inputStyle} required>
          <option value="" disabled>Select one</option>
          <option value="student">Student</option>
          <option value="working">Working Professional</option>
        </select>

        {form.status === "student" && (
          <>
            <label style={labelStyle}>Year of Study</label>
            <select name="year" value={form.year} onChange={handleChange} style={inputStyle} required>
              <option value="" disabled>Select year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="Final Year">Final Year</option>
            </select>
          </>
        )}

        {form.status === "working" && (
          <>
            <label style={labelStyle}>Years of Experience</label>
            <select name="experience" value={form.experience} onChange={handleChange} style={inputStyle} required>
              <option value="" disabled>Select experience</option>
              <option value="0-1 Years">0–1 Years</option>
              <option value="1-2 Years">1–2 Years</option>
              <option value="2-5 Years">2–5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>
          </>
        )}

        <label style={labelStyle}>Branch</label>
        <select name="branch" value={form.branch} onChange={handleChange} style={inputStyle} required>
          <option value="" disabled>Select your branch</option>
          {BRANCHES.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <label style={labelStyle}>Domain / Field of Interest</label>
        <input
          name="domain"
          placeholder="e.g. Web Development"
          value={form.domain}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <p style={{ fontSize: "12px", color: "#71717a", marginTop: "16px" }}>
          💡 Your skills will be automatically detected once you upload your resume.
        </p>

        <button type="submit" style={buttonStyle}>Save & Continue</button>
      </form>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "12px",
  color: "#a1a1aa",
  marginBottom: "6px",
  marginTop: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  background: "#0f1117",
  border: "1px solid #262a3b",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "14px",
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "11px",
  background: "#6366f1",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "22px",
  fontWeight: "600",
};

export default Onboarding;