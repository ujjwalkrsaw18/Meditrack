import { useNavigate } from "react-router-dom";
import "../App.css";

function ShowTime() {

  const navigate = useNavigate();

  const movie = JSON.parse(localStorage.getItem("selectedMovie"));
  const cinema = JSON.parse(localStorage.getItem("selectedCinema"));
  const city = localStorage.getItem("selectedCity");
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const today = new Date().toISOString().split("T")[0];

  const timings = [
    "10:00 AM",
    "01:00 PM",
    "04:00 PM",
    "07:00 PM",
    "10:00 PM"
  ];

  const bookTicket = (time) => {

    const booking = {
      user: user?.email,
      movie: movie?.Title,
      city,
      cinema: cinema?.name,
      date: today,
      time
    };

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    navigate("/success");
  };

  return (
    <div className="showtime-container">

      <h1>{movie?.Title}</h1>
      <p>{cinema?.name} | {city}</p>
      <p>Date : {today}</p>

      <h3>Select Show Time</h3>

      <div className="time-grid">
        {timings.map((time, index) => (
          <button
            key={index}
            className="time-btn"
            onClick={() => bookTicket(time)}
          >
            {time}
          </button>
        ))}
      </div>

    </div>
  );
}

export default ShowTime;
