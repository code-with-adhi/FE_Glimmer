import React, { useState, useEffect } from "react";
import { API_URL } from "../App";

// Helper function to fetch data
const apiFetch = (url, token, options = {}) => {
  return fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  }).then((res) => {
    if (!res.ok) throw new Error(`API request failed: ${url}`);
    // Handle 204 No Content for DELETE
    if (res.status === 204) return null;
    return res.json();
  });
};

function TopPicksSetup() {
  const [myPicks, setMyPicks] = useState([]); // User's selected picks { id, topPick: { id, name } }
  const [allMovies, setAllMovies] = useState([]);
  const [allMusic, setAllMusic] = useState([]);
  const [allSports, setAllSports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("glimmerToken");

  // Fetches all data on component load
  useEffect(() => {
    const loadAllData = async () => {
      try {
        if (!token) throw new Error("Not authenticated");

        // Fetch all data in parallel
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

  // Check if a pick is already selected
  const isSelected = (pickId) => {
    return myPicks.some((myPick) => myPick.topPick.id === pickId);
  };

  // Get the 'UserTopPick' ID for deletion
  const getMyPickId = (pickId) => {
    const myPick = myPicks.find((p) => p.topPick.id === pickId);
    return myPick ? myPick.id : null;
  };

  // Add or remove a pick
  const handlePickClick = async (pickId) => {
    try {
      if (isSelected(pickId)) {
        // --- REMOVE PICK ---
        const userTopPickId = getMyPickId(pickId);
        if (!userTopPickId) return;

        await apiFetch(`/api/me/toppicks/${userTopPickId}`, token, {
          method: "DELETE",
        });
        // Update state by removing this pick
        setMyPicks(myPicks.filter((p) => p.id !== userTopPickId));
      } else {
        // --- ADD PICK ---
        const newPick = await apiFetch(
          `/api/me/toppicks?topPickId=${pickId}`,
          token,
          { method: "POST" }
        );
        // Update state by adding this new pick
        setMyPicks([...myPicks, newPick]);
      }
    } catch (err) {
      setError(`Failed to update pick: ${err.message}`);
    }
  };

  if (loading) return <div>Loading Top Picks...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  // Reusable component to render a list of picks
  const PickList = ({ title, picks }) => (
    <div style={{ marginBottom: "20px" }}>
      <h3>{title}</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {picks.map((pick) => (
          <button
            key={pick.id}
            onClick={() => handlePickClick(pick.id)}
            style={{
              padding: "10px",
              cursor: "pointer",
              backgroundColor: isSelected(pick.id) ? "blue" : "lightgray",
              color: isSelected(pick.id) ? "white" : "black",
              border: "none",
              borderRadius: "5px",
            }}
          >
            {pick.name}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ padding: "0 20px" }}>
      <h2>Select Your Top Picks</h2>
      <p>Your matches are based on these. Choose wisely!</p>

      <PickList title="Favorite Music Artists" picks={allMusic} />
      <PickList title="Favorite Movies" picks={allMovies} />
      <PickList title="Favorite Sports Teams" picks={allSports} />
    </div>
  );
}

export default TopPicksSetup;
