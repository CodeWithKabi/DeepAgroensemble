import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = () => {

    if (!username || !password)
      return;

    navigate("/");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-logo">
          🌱
        </div>

        <h1>
          DeepAgroEnsemble
        </h1>

        <p>
          Precision Weed Detection System
        </p>

        <div className="login-form">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <div className="remember-row">

            <label>

              <input
                type="checkbox"
              />

              Remember Me

            </label>

            <span>
              Forgot Password?
            </span>

          </div>

          <button
            className="upload-btn"
            onClick={handleLogin}
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}