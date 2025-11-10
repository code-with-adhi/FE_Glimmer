import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null); // Clear previous errors

    // Data matching your LoginRequest DTO
    const loginData = { email, password };

    try {
      const response = await fetch("http://localhost:8081/api/users/login", {
        method: "POST", //
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      if (!response.ok) {
        // [cite: 48]
        const errorText = await response.text();
        throw new Error(errorText || "Login failed");
      }

      // If successful, get the LoginResponse { token: "..." } [cite: 46, 55]
      const data = await response.json();

      // --- THIS IS THE KEY STEP ---
      // Save the token to localStorage
      localStorage.setItem("glimmerToken", data.token);

      console.log("Login successful! Token saved.");
      // Here you would redirect to the main app page (e.g., the discovery feed)
      // and update your app's state to show "logged in"
    } catch (error) {
      console.error("Error during login:", error.message);
      setError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
