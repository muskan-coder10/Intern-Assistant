
import { useRef, useState } from "react";
import { uploadResume } from "../../services/resumeService";

function ResumeUpload({ onUploadSuccess }) {
  const fileInputRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError("");
    try {
      const data = await uploadResume(file);
      onUploadSuccess(data);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card" style={{ textAlign: "center", padding: "30px" }}>
      <p style={{ marginBottom: "12px", color: "#a1a1aa" }}>
        Upload your resume to get an instant AI analysis
      </p>
      <p style={{ marginBottom: "12px", fontSize: "12px", color: "#a1a1aa" }}>
        Your profile details and resume are saved and can be viewed by the site admin.
      </p>
      {error && <p style={{ color: "#ef4444", fontSize: "13px", marginBottom: "10px" }}>{error}</p>}
      <input
        type="file"
        accept=".pdf,.docx"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
      <button
        onClick={() => fileInputRef.current.click()}
        disabled={uploading}
        style={{
          background: "#6366f1",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: uploading ? "not-allowed" : "pointer",
          opacity: uploading ? 0.7 : 1,
        }}
      >
        {uploading ? "Uploading..." : "Upload New Resume"}
      </button>
    </div>
  );
}

export default ResumeUpload;
