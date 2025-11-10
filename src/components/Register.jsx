import React, { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(""); // Note: Your backend expects a Date [cite: 59]
  const [gender, setGender] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevent default form submission

    // The data to send, matching your UserRegistrationRequest DTO
    const registrationData = {
      email,
      password,
      firstName,
      dateOfBirth,
      gender,
    };

    try {
      const response = await fetch("http://localhost:8081/api/users/register", {
        method: "POST", //
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
      });

      if (!response.ok) {
        // If the server response is not OK, get the error message
        const errorText = await response.text();
        throw new Error(errorText || "Registration failed"); // [cite: 45]
      }

      // If successful, parse the new user object [cite: 45]
      const newUser = await response.json();
      console.log("Registration successful:", newUser);
      // Here you would typically redirect the user to the login page
      // e.g., using React Router's useNavigate() hook
    } catch (error) {
      console.error("Error during registration:", error.message);
      // Here you would show the error to the user
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Account</h2>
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
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="First Name"
        required
      />
      <input
        type="date" // Using type="date" helps format the string for your backend
        value={dateOfBirth}
        onChange={(e) => setDateOfBirth(e.target.value)}
        placeholder="Date of Birth"
        required
      />
      <input
        type="text"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
        placeholder="Gender"
        required
      />
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
