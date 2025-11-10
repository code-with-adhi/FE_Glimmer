import React, { useState, useEffect } from "react";
import { API_URL } from "../App";

// Helper function
const apiFetch = (url, token, options = {}) => {
  return fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  }).then((res) => {
    if (!res.ok) throw new Error(`API request failed: ${url}`);
    if (res.status === 204) return null;
    return res.json();
  });
};

function TopPicksSetup() {
  const [myPicks, setMyPicks] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [allMusic, setAllMusic] = useState([]);
  const [allSports, setAllSports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("glimmerToken");

  useEffect(() => {
    const loadAllData = async () => {
      try {
        if (!token) throw new Error("Not authenticated");

        const [userData, movies, music, sports] = await Promise.all([
          apiFetch("/api/users/me", token),
          apiFetch("/api/toppicks?category=MOVIE", token),
          apiFetch("/api/toppicks?category=MUSIC_ARTIST", token),
          apiFetch("/api/toppicks?category=SPORT_TEAM", token),
        ]);

        setMyPicks(userData.topPicks || []);
        setAllMovies(movies || []);
        setAllMusic(music || []);
        setAllSports(sports || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, [token]);

  const isSelected = (pickId) => {
    return myPicks.some((myPick) => myPick.topPick.id === pickId);
  };

  const getMyPickId = (pickId) => {
    const myPick = myPicks.find((p) => p.topPick.id === pickId);
    return myPick ? myPick.id : null;
  };

  const handlePickClick = async (pickId) => {
    setError(null); // Clear old errors
    try {
      if (isSelected(pickId)) {
        const userTopPickId = getMyPickId(pickId);
        if (!userTopPickId) return;

        await apiFetch(`/api/me/toppicks/${userTopPickId}`, token, {
          method: "DELETE",
        });
        setMyPicks(myPicks.filter((p) => p.id !== userTopPickId));
      } else {
        const newPick = await apiFetch(
          `/api/me/toppicks?topPickId=${pickId}`,
          token,
          { method: "POST" }
        );
        setMyPicks([...myPicks, newPick]);
      }
    } catch (err) {
      setError(`Failed to update pick: ${err.message}`);
    }
  };

  if (loading)
    return <div className="loading-message">Loading Top Picks...</div>;

  // Reusable component to render a list of picks
  const PickList = ({ title, picks }) => (
    <div className="picks-category">
      <h3>{title}</h3>
      {picks.length > 0 ? (
        <div className="picks-grid">
          {picks.map((pick) => (
            <button
              key={pick.id}
              onClick={() => handlePickClick(pick.id)}
              className={`pick-btn ${isSelected(pick.id) ? "selected" : ""}`}
            >
              {pick.name}
            </button>
          ))}
        </div>
      ) : (
        <p>No {title} available.</p>
      )}
    </div>
  );

  return (
    <div>
      <h2>Select Your Top Picks</h2>
      <p>Your matches are based on these. Choose wisely!</p>

      {error && (
        <p className="error-message" style={{ marginBottom: "1rem" }}>
          {error}
        </p>
      )}

      <PickList title="Favorite Music Artists" picks={allMusic} />
      <PickList title="Favorite Movies" picks={allMovies} />
      <PickList title="Favorite Sports Teams" picks={allSports} />
    </div>
  );
}

export default TopPicksSetup;
