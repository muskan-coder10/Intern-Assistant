import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Resume", path: "/resume" },
  { name: "Jobs", path: "/jobs" },
  { name: "Skill Gap", path: "/skillgap" },
  { name: "Roadmap", path: "/roadmap" },
  { name: "Interview", path: "/interview" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        backgroundColor: "#151824",
        padding: "20px 15px",
        borderRight: "1px solid #262a3b",
      }}
    >
      <h2 style={{ marginBottom: "30px", fontSize: "20px" }}>
        <span style={{ color: "#6366f1" }}>Intern</span>Assistant 
      </h2>

      <ul style={{ listStyle: "none" }}>
        {menuItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <li key={item.path} style={{ marginBottom: "6px" }}>
              <Link
                to={item.path}
                style={{
                  display: "block",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  backgroundColor: active ? "#6366f1" : "transparent",
                  color: active ? "#fff" : "#a1a1aa",
                  fontWeight: active ? "600" : "400",
                }}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;