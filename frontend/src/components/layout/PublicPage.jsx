import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./PublicPage.css";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Jobs", to: "/jobs" },
  { label: "Resources", to: "/resources" },
  { label: "Roadmap", to: "/roadmap" },
  { label: "About", to: "/about" },
];

export default function PublicPage({ title, subtitle, children }) {
  const { user } = useAuth();

  return (
    <div className="pp">
      <header className="pp-nav">
        <Link to="/" className="pp-logo">Intern<em>AI</em></Link>
        <nav>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className="pp-link">{l.label}</NavLink>
          ))}
        </nav>
        <Link to={user ? "/dashboard" : "/login"} className="pp-login">
          {user ? "My Account" : "Login / Sign Up"}
        </Link>
      </header>
      <main className="pp-main">
        <h1>{title}</h1>
        <p className="pp-sub">{subtitle}</p>
        <div className="pp-grid">{children}</div>
      </main>
    </div>
  );
}