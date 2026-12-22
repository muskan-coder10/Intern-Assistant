import { Link } from "react-router-dom";
import {
  GraduationCap, Sparkles, Rocket, ArrowRight, Play, Bell,
  User, Briefcase, TrendingUp, Bot, Star,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import heroImage from "../assets/hero-before-after.png";
import "./Landing.css";

// Demo video ka link yahan daalo. Khali rahega to "coming soon" dikhega.
const DEMO_URL = "";

const NAV_LINKS = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Jobs", to: "/jobs" },
  { label: "Resources", to: "/resources" },
  { label: "Roadmap", to: "/roadmap" },
  { label: "About", to: "/about" },
];

const FEATURES = [
  { icon: Briefcase, lines: ["Find Internships", "& Placements"] },
  { icon: TrendingUp, lines: ["Build Your Skills", "with Roadmaps"] },
  { icon: Bot, lines: ["Get AI-Powered", "Recommendations"] },
  { icon: Star, lines: ["Track Your Progress", "& Achievements"] },
];

export default function Landing() {
  const { user } = useAuth();

  const openDemo = () => {
    if (DEMO_URL) window.open(DEMO_URL, "_blank", "noopener,noreferrer");
    else alert("Demo coming soon!");
  };

  return (
    <div className="lp">
      <div className="lp-canvas">
        <header className="lp-nav">
          <div className="lp-logo">
            <GraduationCap className="lp-logo-icon" />
            <span>Intern<em>AI</em></span>
          </div>

          <nav className="lp-links">
            <a className="lp-link active" href="#top">Home</a>
            {NAV_LINKS.map((item) => (
              <Link key={item.label} className="lp-link" to={item.to}>{item.label}</Link>
            ))}
          </nav>

          <div className="lp-actions">
            <Link to="/dashboard" className="lp-bell" aria-label="Notifications"><Bell /></Link>
            <Link to={user ? "/dashboard" : "/login"} className="lp-login">
              <User /> {user ? "My Account" : "Login / Sign Up"}
            </Link>
          </div>
        </header>

        <main className="lp-hero">
          <img
            className="lp-art"
            src={heroImage}
            alt="Before: a confused student. After: a happy student who got placed with InternAI."
          />

          <section className="lp-copy">
            <div className="lp-badge"><Sparkles /> AI-Powered Career Companion</div>
            <h1>Intern<em>AI</em></h1>
            <h2>
              Your AI <em>Internship</em> &amp;<br />
              <em>Placement</em> Assistant
            </h2>
            <p className="lp-tagline">Plan. Prepare. <span>Get Placed.</span></p>
            <p className="lp-desc">
              From skill building to job opportunities —<br />
              InternAI is here to guide you at every step of{" "}<br />
              your career journey.
            </p>
            <div className="lp-cta">
              <Link to={user ? "/dashboard" : "/signup"} className="lp-btn primary">
                <Rocket /> Get Started <ArrowRight />
              </Link>
              <button type="button" className="lp-btn outline" onClick={openDemo}>
                <span className="lp-play"><Play /></span> Watch Demo
              </button>
            </div>
          </section>
        </main>

        <section className="lp-features" id="features">
          {FEATURES.map(({ icon: Icon, lines }) => (
            <div className="lp-feature" key={lines[0]}>
              <Icon />
              <p>{lines[0]}<br />{lines[1]}</p>
            </div>
          ))}
        </section>

        <footer className="lp-footer">Dream Bigger. Prepare Better. Achieve More. 🚀</footer>
      </div>
    </div>
  );
}