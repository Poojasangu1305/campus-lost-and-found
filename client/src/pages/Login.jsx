import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {

        // store token
        localStorage.setItem("token", data.token);

        // store user id (needed for delete authorization)
        localStorage.setItem("userId", data._id);

        // go to dashboard
        navigate("/user");

      } else {

        alert(data.message || "Login failed");

      }

    } catch (error) {

      console.error(error);
      alert("Server error");

    }

  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <br /><br />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <br /><br />

          <button type="submit">Login</button>

        </form>

        <br />

        <p className="register-text">
          Don't have an account?
          <button onClick={() => navigate("/register")}>
            Register
          </button>
        </p>

      </div>

    </div>

  );

}

export default Login;