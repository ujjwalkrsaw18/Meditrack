import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            // Decode token or fetch user profile if endpoint exists
            // For now, we'll just assume validity or check expiry if we had a util
            // In a real app, verify token with backend
            const storedRole = localStorage.getItem("role"); // Simple storage for demo
            setUser({ token, role: storedRole });
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
            email,
            password,
        });
        localStorage.setItem("token", res.data.token);

        // Decode role from token (simplified here, ideally decode JWT)
        // For this demo, I'll fetch/derive role or just re-fetch user details
        // Let's assume the backend *could* return the user object too, but it returns only token.
        // We'll decode the token payload broadly
        const payload = JSON.parse(atob(res.data.token.split('.')[1]));
        localStorage.setItem("role", payload.role);

        setUser({ token: res.data.token, role: payload.role });
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
