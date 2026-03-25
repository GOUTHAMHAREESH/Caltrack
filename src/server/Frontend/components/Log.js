import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaUser } from "react-icons/fa";
import { MdKey } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Log({
  isAdmin,
  setIsAdmin,
  setIsLoggedIn,
  handleAdminLoginClick,
  handleUserRegistrationClick,
  setUsername,
  username,
}) {
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(undefined);
  const [alertType, setAlertType] = useState("danger");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = {};
    if (password.length < 6) {
      validationErrors.password = "Password should be at least 6 characters";
    }
    if (username.length < 6) {
      validationErrors.username = "Username should be at least 6 characters";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const res = await axios.post("http://localhost:8082/api/auth/login", {
          username: username,
          password,
        });

        const token = res.data.token;
        localStorage.setItem("token", token);
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("username", username);
        setIsLoggedIn(true);
        setUsername(username);

        setAlertType("success");
        setStatus("Login successful!");

        setTimeout(() => {
          if (isAdmin) {
            navigate("/Admin");
          } else {
            navigate("/"); // Redirect to home instead of /UserDashboard
          }
        }, 1000);
      } catch (err) {
        if (err.response?.status === 401) {
          setAlertType("danger");
          setStatus("Invalid username or password.");
        } else {
          setAlertType("danger");
          setStatus("Something went wrong. Please try again.");
        }
      }
    }
  };

  return (
    <div className="p-5">
      <div className="logbox">
        <form onSubmit={handleSubmit}>
          <h1>User Login</h1>

          {status && (
            <div className={`alert alert-${alertType} text-center`} role="alert">
              {status}
            </div>
          )}

          <div className="input-box">
            <input
              type="text"
              placeholder="Username"
              name="username"
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <FaUser className="icon" />
            {errors.username && <span style={{ color: "red" }}>{errors.username}</span>}
          </div>

          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <MdKey className="icon" />
            {errors.password && <span style={{ color: "red" }}>{errors.password}</span>}
          </div>

          <button type="submit">Login</button>

          <div className="text-center">
            <p className="p-3 pb-0 admin-link">
              New User? <span onClick={handleUserRegistrationClick}>Register</span>
            </p>
            <p className="p-3 pb-0 pt-0 admin-link">
              If you are an admin, <span onClick={handleAdminLoginClick}>click here</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Log;
