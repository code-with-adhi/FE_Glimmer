import React, { useState, useEffect } from "react";
import { API_URL } from "../App";

function DiscoveryFeed() {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const token = localStorage.getItem("glimmerToken");
        if (!token) throw new Error("No token found. Please log in.");

        const response = await fetch(`${API_URL}/api/discovery/feed`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error(
            "Failed to fetch feed. Your session might be expired."
          );
        }

        const data = await response.json();
        setFeed(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, []);

  if (loading) return <div>Loading your feed...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: "0 20px" }}>
      <h2>Your Discovery Feed</h2>
      <div className="feed-list">
        {feed.length === 0 ? (
          <p>No users found yet. Add some Top Picks!</p>
        ) : (
          feed.map((item) => (
            <div
              key={item.user.id}
              style={{
                border: "1px solid #ccc",
                margin: "10px",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              <h3>{item.user.firstName}</h3>
              <p>
                Compatibility: <b>{item.compatibilityScore.toFixed(0)}%</b>
              </p>
              <p>Bio: {item.user.profile?.bio || "No bio yet."}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DiscoveryFeed;
