import React, { useState } from "react";
import { useAuth } from "../../context/AuthProvide";
import pnone from "../../assets/dl.beatsnoop 1.png";
import scss from "../registration/Registration.module.scss";

const Registration = () => {
  const { register, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    const user = await register(email, password);
    console.log("Registered user", user);
  };

  return (
    <div className="container">
      <div className={scss.registration}>
        <img src={pnone} alt="" />
        <div className={scss.register_left}>
          <h2>Register</h2>
          <form onSubmit={handleRegister}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className={scss.btn}>
              <button type="button" onClick={signInWithGoogle}>
                Sign Up with Google
              </button>
            </div>
            <button type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Registration;
