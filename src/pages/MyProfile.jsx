import React, { useState, useEffect } from "react";
import { API_URL } from "../App";

function MyProfile() {
  const [user, setUser] = useState(null);
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("glimmerToken");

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
        setBio(userData.profile?.bio || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [token]);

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
        body: JSON.stringify({ bio: bio }),
      });

      if (!response.ok) throw new Error("Failed to update profile");

      const updatedProfile = await response.json();
      setBio(updatedProfile.bio);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="loading-message">Loading profile...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!user) return <div>User not found.</div>;

  return (
    <div>
      <h2>My Profile</h2>
      <form onSubmit={handleSubmit} className="profile-form">
        <h3>Hi, {user.firstName}!</h3>
        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <div className="form-group">
          <label className="form-label" htmlFor="bio">
            Your Bio
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows="5"
            placeholder="Tell everyone about yourself..."
            className="form-input"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Save Bio
        </button>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
}

export default MyProfile;
