import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/login.css";

export default function Signup() {

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSignup = async () => {

    const response = await fetch(
      "http://localhost:5000/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      }
    );

    const data = await response.json();

    if (data.success) {
      navigate("/login");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="auth-title">
          Signup
        </h1>

        <input
          className="auth-input"
          type="text"
          placeholder="Name"
          onChange={(e) =>
            setUserData({
              ...userData,
              name: e.target.value,
            })
          }
        />

        <input
          className="auth-input"
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setUserData({
              ...userData,
              email: e.target.value,
            })
          }
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setUserData({
              ...userData,
              password: e.target.value,
            })
          }
        />

        <button
          className="auth-button"
          onClick={handleSignup}
        >
          Signup
        </button>

        <p className="auth-text">
          Already have an account?{" "}
          <Link
            to="/login"
            className="auth-link"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}