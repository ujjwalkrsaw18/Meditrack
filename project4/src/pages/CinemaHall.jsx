import { useNavigate } from "react-router-dom";
import "../App.css";

function CinemaHall() {
  const navigate = useNavigate();

  const movie = JSON.parse(localStorage.getItem("selectedMovie"));
  const city = localStorage.getItem("selectedCity");

  const cinemas = [
    { name: "PVR Cinemas", location: city },
    { name: "INOX Movies", location: city },
    { name: "Cinepolis", location: city },
    { name: "Wave Cinemas", location: city },
    { name: "Carnival Cinemas", location: city },
    { name: "Miraj Cinemas", location: city }
  ];

  const selectCinema = (cinema) => {
    localStorage.setItem("selectedCinema", JSON.stringify(cinema));
    navigate("/showtime");
  };

  return (
    <div className="cinema-page">

      {/* Movie Banner */}
      <div className="cinema-banner">
        <img
          src={movie?.Poster !== "N/A" ? movie?.Poster : ""}
          alt={movie?.Title}
        />

        <div className="banner-overlay">
          <h1>{movie?.Title}</h1>
          <p>City : {city}</p>
        </div>
      </div>

      {/* Cinema Listing */}
      <h2 className="cinema-title">Select Cinema Hall</h2>

      <div className="cinema-grid">
        {cinemas.map((cinema, index) => (
          <div
            key={index}
            className="cinema-card"
            onClick={() => selectCinema(cinema)}
          >
            <div className="cinema-icon">🎬</div>

            <h3>{cinema.name}</h3>
            <p>{cinema.location}</p>

            <button className="book-btn">
              View Shows →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CinemaHall;
