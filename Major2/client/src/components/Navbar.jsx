import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaUserMd, FaSignOutAlt } from "react-icons/fa";
import "../styles/utils.css";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="glass" style={{ position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid var(--border)" }}>
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "70px" }}>
                <Link to="/" style={{ fontSize: "1.5rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "0.75rem", letterSpacing: "-0.5px" }}>
                    <div style={{ background: "var(--primary)", padding: "8px", borderRadius: "8px", display: "flex" }}>
                        <FaUserMd style={{ color: "white", fontSize: "1.2rem" }} />
                    </div>
                    <span style={{ color: "var(--text-main)" }}>MediTrack</span>
                </Link>

                <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
                    <Link to="/" style={{ color: "var(--text-muted)", fontWeight: "500" }} className="nav-link">Home</Link>

                    {user ? (
                        <>
                            <Link to="/dashboard" style={{ color: "var(--text-muted)", fontWeight: "500" }} className="nav-link">Dashboard</Link>
                            <button onClick={handleLogout} className="btn" style={{ background: "rgba(239, 68, 68, 0.1)", color: "var(--error)", padding: "0.5rem 1.25rem" }}>
                                <span style={{ marginRight: "0.5rem" }}>Logout</span> <FaSignOutAlt />
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-primary">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
