import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "patient"
    });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (isLogin) {
                await login(formData.email, formData.password);
                navigate("/dashboard");
            } else {
                await axios.post("http://localhost:5000/api/auth/register", formData);
                setIsLogin(true); // Switch to login after successful register
                alert("Registration Successful! Please Login.");
            }
        } catch (err) {
            setError(err.response?.data?.message || "An error occurred");
        }
    };

    return (
        <div style={{ minHeight: "calc(100vh - 100px)", display: "flex", justifyContent: "center", alignItems: "center", padding: "2rem" }}>
            <div className="glass fade-in" style={{ padding: "2.5rem", width: "100%", maxWidth: "450px", borderRadius: "var(--radius-lg)" }}>
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.875rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h2>
                    <p style={{ color: "var(--text-muted)" }}>
                        {isLogin ? "Enter your credentials to access your account" : "Join us to manage your health journey"}
                    </p>
                </div>

                {error && (
                    <div style={{
                        backgroundColor: "rgba(239, 68, 68, 0.1)",
                        color: "var(--error)",
                        padding: "0.75rem",
                        borderRadius: "var(--radius-md)",
                        marginBottom: "1.5rem",
                        textAlign: "center",
                        fontSize: "0.875rem",
                        border: "1px solid rgba(239, 68, 68, 0.2)"
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {!isLogin && (
                        <>
                            <div>
                                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>Full Name</label>
                                <input type="text" name="name" className="input-field" onChange={handleChange} required />
                            </div>
                            <div>
                                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>Role</label>
                                <select name="role" className="input-field" onChange={handleChange} style={{ cursor: "pointer" }}>
                                    <option value="patient">Patient</option>
                                    <option value="doctor">Doctor</option>
                                </select>
                            </div>
                        </>
                    )}
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>Email Address</label>
                        <input type="email" name="email" className="input-field" onChange={handleChange} required />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>Password</label>
                        <input type="password" name="password" className="input-field" onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: "0.5rem", justifyContent: "center", fontSize: "1rem" }}>
                        {isLogin ? "Sign In" : "Sign Up"}
                    </button>
                </form>

                <div style={{ textAlign: "center", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError("");
                            }}
                            style={{ color: "var(--primary)", fontWeight: "600", marginLeft: "0.25rem" }}
                            className="btn-link"
                        >
                            {isLogin ? "Register here" : "Login here"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Auth;
