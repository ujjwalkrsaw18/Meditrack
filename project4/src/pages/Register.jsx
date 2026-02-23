import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({ email: "", password: "" });
  const nav = useNavigate();

  const handleRegister = () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered Successfully");
    nav("/");
  };

  return (
    <div className="auth">
      <h2>Register</h2>
      <input placeholder="Email" onChange={e => setUser({...user,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setUser({...user,password:e.target.value})}/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
