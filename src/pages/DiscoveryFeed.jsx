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

  if (loading)
    return <div className="loading-message">Loading your feed...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div>
      <h2>Your Discovery Feed</h2>
      <div className="feed-list">
        {feed.length === 0 ? (
          <p className="info-message">
            No users found yet. Add some Top Picks to find matches!
          </p>
        ) : (
          feed.map((item) => (
            <div key={item.user.id} className="user-card">
              <h3>{item.user.firstName}</h3>
              <p className="compatibility-score">
                Compatibility: <b>{item.compatibilityScore.toFixed(0)}%</b>
              </p>
              <p className="user-bio">
                {item.user.profile?.bio || "No bio yet."}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DiscoveryFeed;
