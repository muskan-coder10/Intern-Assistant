import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api.get("/admin/users")
      .then((res) => { setUsers(res.data); setMessage(""); })
      .catch((err) => setMessage(err.response?.data?.message || "Could not load users"));
  }, []);

  const download = async (resume) => {
    const res = await api.get(`/admin/resume/${resume._id}`, { responseType: "blob" });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = resume.fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (message) return <p>{message}</p>;

  return (
    <div>
      <h2>All Users ({users.length})</h2>
      {users.map((u) => (
        <div className="card" key={u._id} style={{ marginBottom: 16, padding: 20 }}>
          <h3>{u.name}</h3>
          <p>{u.email}</p>
          <p>Joined: {new Date(u.createdAt).toLocaleString()}</p>
          <p>Status: {u.status || "-"} | Year: {u.year || "-"} | Branch: {u.branch || "-"}</p>
          <p>Experience: {u.experience || "-"} | Domain: {u.domain || "-"}</p>
          {u.resumes.length === 0 && <p>No resume uploaded</p>}
          {u.resumes.map((r) => (
            <div key={r._id} style={{ marginTop: 10 }}>
              <p>{r.fileName}: ATS {r.atsScore}/100</p>
              <p>Skills: {r.skillsFound.join(", ")}</p>
              <button onClick={() => download(r)}>Download resume</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Admin;