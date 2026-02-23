import { Link } from "react-router-dom";
import "../styles/utils.css";

const Home = () => {
    return (
        <div style={{ minHeight: "calc(100vh - 70px)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: "3rem", padding: "2rem 0" }}>
            <div className="fade-in" style={{ maxWidth: "800px" }}>
                <div style={{ marginBottom: "1rem" }}>
                    <span style={{ background: "rgba(14, 165, 233, 0.1)", color: "var(--primary)", padding: "0.25rem 0.75rem", borderRadius: "20px", fontSize: "0.875rem", fontWeight: "600" }}>
                        Revolutionizing Healthcare
                    </span>
                </div>
                <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: "800", lineHeight: "1.1", marginBottom: "1.5rem", letterSpacing: "-1px" }}>
                    Manage Your Health <br />
                    <span style={{ background: "linear-gradient(to right, var(--primary), var(--secondary))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        With Confidence
                    </span>
                </h1>
                <p style={{ fontSize: "1.25rem", color: "var(--text-muted)", marginBottom: "2.5rem", lineHeight: "1.6" }}>
                    Book appointments, track medical records, and consult with top specialists—all in one secure platform designed for you.
                </p>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                    <Link to="/login" className="btn btn-primary" style={{ padding: "0.875rem 2rem", fontSize: "1.125rem" }}>
                        Get Started
                    </Link>
                    <a href="#features" className="btn btn-secondary" style={{ padding: "0.875rem 2rem", fontSize: "1.125rem" }}>
                        Learn More
                    </a>
                </div>
            </div>

            <div className="glass fade-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", padding: "2rem", width: "100%", maxWidth: "900px", borderRadius: "var(--radius-lg)", animationDelay: "0.2s" }}>
                <div style={{ padding: "1.5rem", textAlign: "center" }}>
                    <h3 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--primary)", marginBottom: "0.5rem" }}>50+</h3>
                    <p style={{ color: "var(--text-muted)", fontWeight: "500" }}>Expert Specialists</p>
                </div>
                <div style={{ padding: "1.5rem", textAlign: "center", borderLeft: "1px solid var(--border)", borderRight: "1px solid var(--border)" }}>
                    <h3 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--secondary)", marginBottom: "0.5rem" }}>24/7</h3>
                    <p style={{ color: "var(--text-muted)", fontWeight: "500" }}>Instant Support</p>
                </div>
                <div style={{ padding: "1.5rem", textAlign: "center" }}>
                    <h3 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--accent)", marginBottom: "0.5rem" }}>10k+</h3>
                    <p style={{ color: "var(--text-muted)", fontWeight: "500" }}>Happy Patients</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
