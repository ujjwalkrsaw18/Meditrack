import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CinemaHall from "./pages/CinemaHall";
import ShowTime from "./pages/ShowTime";
import Success from "./pages/Success";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/cinema" element={<CinemaHall />} />
      <Route path="/showtime" element={<ShowTime />} />
      <Route path="/success" element={<Success />} />
    </Routes>
  );
}

export default App;
