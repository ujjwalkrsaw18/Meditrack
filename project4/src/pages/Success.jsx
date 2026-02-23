import { useNavigate } from "react-router-dom";
import "../App.css";

function Success() {

  const navigate = useNavigate();

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const latest = bookings[bookings.length - 1];

  return (
    <div className="success-container">

      <div className="success-card">

        <h2>🎉 Ticket Booked Successfully</h2>

        <p><strong>Movie :</strong> {latest?.movie}</p>
        <p><strong>Cinema :</strong> {latest?.cinema}</p>
        <p><strong>City :</strong> {latest?.city}</p>
        <p><strong>Date :</strong> {latest?.date}</p>
        <p><strong>Time :</strong> {latest?.time}</p>

        <button
          className="auth-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default Success;
