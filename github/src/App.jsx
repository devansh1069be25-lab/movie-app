
import "./App.css";
import { useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    const apikey = "1cca0c72";
    const url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try {
      setLoading(true);
      setError("");

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "False") {
        throw new Error(data.Error);
      }

      setResult(data.Search || []);
    } 
    catch (err) {
      setError(err.message);
      setResult([]);
    } 
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <h3>Loading...</h3>}
      {error && <h3>{error}</h3>}

      <div className="movie-List">
        {result.map((val) => (
          <div className="movie" key={val.imdbID}>
            <img src={val.Poster} alt={val.Title} />
            <h2>{val.Title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
