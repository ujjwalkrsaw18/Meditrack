import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [newAppointment, setNewAppointment] = useState({
        doctor_id: "",
        date: "",
        timeSlot: ""
    });
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token");
                const [apptRes, docRes] = await Promise.all([
                    axios.get("http://localhost:5000/api/appointments", {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get("http://localhost:5000/api/users/doctors", {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);
                setAppointments(apptRes.data);
                setDoctors(docRes.data);
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };
        fetchData();
    }, []);

    const handleBooking = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/appointments", newAppointment, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
            });
            alert("Appointment Booked!");
            window.location.reload();
        } catch (err) {
            alert(err.response?.data?.message || "Booking Failed");
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(
                `http://localhost:5000/api/appointments/${id}`,
                { status },
                { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
            );
            setAppointments(appointments.map((appt) => (appt._id === id ? { ...appt, status } : appt)));
        } catch (err) {
            console.error("Error updating status", err);
        }
    };

    return (
        <div className="fade-in" style={{ padding: "2rem 0" }}>
            <div style={{ marginBottom: "2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Dashboard</h1>
                    <p style={{ color: "var(--text-muted)" }}>Welcome back, <span style={{ color: "var(--primary)", fontWeight: "600" }}>{user?.name}</span></p>
                </div>
                <div style={{ background: "var(--bg-secondary)", padding: "0.5rem 1rem", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Role: </span>
                    <span style={{ textTransform: "capitalize", fontWeight: "600" }}>{user?.role}</span>
                </div>
            </div>

            {user?.role === 'patient' && (
                <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "2rem", marginBottom: "2rem" }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "1.5rem" }}>Book New Appointment</h3>
                    <form onSubmit={handleBooking} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
                        <select
                            className="input-field"
                            onChange={(e) => setNewAppointment({ ...newAppointment, doctor_id: e.target.value })}
                            required
                        >
                            <option value="">Select Doctor</option>
                            {doctors.map(doc => (
                                <option key={doc._id} value={doc._id}>Dr. {doc.name}</option>
                            ))}
                        </select>
                        <input
                            type="date"
                            className="input-field"
                            onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                            required
                        />
                        <input
                            type="time"
                            className="input-field"
                            onChange={(e) => setNewAppointment({ ...newAppointment, timeSlot: e.target.value })}
                            required
                        />
                        <button type="submit" className="btn btn-primary" style={{ gridColumn: "1 / -1", justifySelf: "start" }}>Confirm Booking</button>
                    </form>
                </div>
            )}

            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "2rem" }}>
                <h2 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    Your Appointments
                    <span style={{ background: "var(--bg-input)", color: "var(--text-muted)", fontSize: "0.875rem", padding: "0.25rem 0.75rem", borderRadius: "20px" }}>
                        {appointments.length}
                    </span>
                </h2>

                {appointments.length > 0 ? (
                    <div style={{ display: "grid", gap: "1rem" }}>
                        {appointments.map((appt) => (
                            <div key={appt._id} style={{
                                padding: "1.5rem",
                                background: "rgba(255, 255, 255, 0.03)",
                                borderRadius: "var(--radius-md)",
                                border: "1px solid var(--border)",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                transition: "var(--transition)"
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"}
                                onMouseLeave={e => e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)"}
                            >
                                <div>
                                    <h3 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "0.25rem" }}>
                                        {appt.doctorName?.name || "Doctor Appointment"}
                                    </h3>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
                                        {new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}
                                    </p>
                                    <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: "0.25rem" }}>
                                        {user.role === 'patient' ? `Dr. ${appt.doctorName?.name || 'Unknown'}` : `Patient: ${appt.patientName?.name || 'Unknown'}`}
                                    </p>
                                </div>
                                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                                    <div style={{
                                        padding: "0.5rem 1rem",
                                        borderRadius: "20px",
                                        fontSize: "0.875rem",
                                        fontWeight: "600",
                                        background: appt.status === "confirmed" || appt.status === "approved" ? "rgba(16, 185, 129, 0.1)" : appt.status === "rejected" ? "rgba(239, 68, 68, 0.1)" : "rgba(245, 158, 11, 0.1)",
                                        color: appt.status === "confirmed" || appt.status === "approved" ? "var(--success)" : appt.status === "rejected" ? "var(--error)" : "var(--warning)"
                                    }}>
                                        {appt.status}
                                    </div>

                                    {user?.role === "doctor" && appt.status === "pending" && (
                                        <div style={{ display: "flex", gap: "0.5rem" }}>
                                            <button
                                                onClick={() => handleStatusUpdate(appt._id, "confirmed")}
                                                className="btn"
                                                style={{ background: "var(--success)", color: "white", padding: "0.3rem 0.8rem", fontSize: "0.8rem" }}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(appt._id, "rejected")}
                                                className="btn"
                                                style={{ background: "var(--error)", color: "white", padding: "0.3rem 0.8rem", fontSize: "0.8rem" }}
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--text-muted)" }}>
                        <p style={{ marginBottom: "1rem", fontSize: "1.125rem" }}>No appointments found.</p>
                        {user?.role === 'patient' && (
                            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Use the form above to book your first appointment.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
