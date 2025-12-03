import React, { useState } from "react";
import { auth } from "../config/Firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import '../styles/Login.css'

const Login = () => {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const fixedEmail = "mabdullahmabdullah206@gmail.com"; // set your email here

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, fixedEmail, password);
      navigate("/admin"); // go to admin page
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      <p>Email: {fixedEmail}</p>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
