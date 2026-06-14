import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (password === "אולגה") {
      localStorage.setItem("adminAuth", "true");
      navigate("/admin");
    } else {
      setError("סיסמה שגויה");
    }
  };

  return (
    <div className="admin-login">
      <div className="login-card">
        <h1>אולגה אומנסקי</h1>

        <p>מערכת ניהול</p>

        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="סיסמה"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            כניסה למערכת
          </button>

          {error && (
            <p style={{ color: "red" }}>
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;