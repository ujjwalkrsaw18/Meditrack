import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("Spider-Man");
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const cities = [
    "Delhi","Mumbai","Bangalore","Hyderabad","Chennai","Kolkata","Pune",
    "Ahmedabad","Jaipur","Lucknow","Chandigarh","Bhopal","Indore",
    "Patna","Ranchi","Surat","Nagpur","Amritsar","Ludhiana","Noida",
    "Gurgaon","Kanpur","Varanasi","Agra","Meerut","Jalandhar",
    "Dehradun","Shimla","Goa","Guwahati","Coimbatore","Madurai",
    "Mysore","Vijayawada","Visakhapatnam","Trivandrum","Kochi"
  ];

  const API_KEY = "thewdb";

  const fetchMovies = async () => {
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
      );
      if (res.data.Search) {
        setMovies(res.data.Search);
      } else {
        setMovies([]);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const selectMovie = (movie) => {
    if (!city) {
      alert("Please select city");
      return;
    }

    localStorage.setItem("selectedMovie", JSON.stringify(movie));
    localStorage.setItem("selectedCity", city);
    navigate("/cinema");
  };

  return (
    <div className="app">
      <h1>Movie Booking</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={fetchMovies}>Search</button>
      </div>

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">Select City</option>
        {cities.map((c, index) => (
          <option key={index}>{c}</option>
        ))}
      </select>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="movie-card"
            onClick={() => selectMovie(movie)}
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450"
              }
              alt={movie.Title}
            />

            <div className="movie-info">
              <h4>{movie.Title}</h4>
              <p>{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
