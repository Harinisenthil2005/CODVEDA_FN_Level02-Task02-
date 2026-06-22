import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async (username) => {
    if (!username) return;

    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  // Automatically load a profile when the page opens
  useEffect(() => {
    fetchUser("octocat");
  }, []);

  return (
    <div className="app">
      <h1>GitHub Profile Explorer</h1>

      <p className="subtitle">
        Search any GitHub developer and explore their profile instantly
      </p>

      <SearchBar onSearch={fetchUser} />

      {loading && (
        <div className="loading">
          Searching GitHub Profile...
        </div>
      )}

      {error && <h3 className="error">{error}</h3>}

      {user && <UserCard user={user} />}
    </div>
  );
}

export default App;