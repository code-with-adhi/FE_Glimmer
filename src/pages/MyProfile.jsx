import React, { useState, useEffect } from "react";
import { API_URL } from "../App";

function MyProfile() {
  const [user, setUser] = useState(null);
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(""); // For success message

  // Get the token once
  const token = localStorage.getItem("glimmerToken");

  // 1. Fetch user data on load
  useEffect(() => {
    const fetchUserData = async () => {
      if (!token) {
        setError("No token found");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error("Could not fetch user data");

        const userData = await response.json();
        setUser(userData);
        // Set the bio from the loaded profile
        setBio(userData.profile?.bio || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [token]);

  // 2. Handle the bio update
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/profiles/me`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bio: bio }), // DTO is { bio: "..." }
      });

      if (!response.ok) throw new Error("Failed to update profile");

      const updatedProfile = await response.json();
      setBio(updatedProfile.bio); // Update state with saved bio
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!user) return <div>User not found.</div>;

  return (
    <div style={{ padding: "0 20px" }}>
      <h2>My Profile</h2>
      <p>
        <strong>Name:</strong> {user.firstName}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <form onSubmit={handleSubmit}>
        <h3>Update Your Bio</h3>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows="4"
          cols="50"
          placeholder="Tell everyone about yourself..."
          style={{ width: "100%", padding: "8px" }}
        />
        <br />
        <button type="submit" style={{ marginTop: "10px", padding: "10px" }}>
          Save Bio
        </button>
      </form>
      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}

export default MyProfile;
