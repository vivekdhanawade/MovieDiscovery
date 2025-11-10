// src/pages/Search.jsx
import { useState } from "react";
import MovieCard from "../components/MovieCard";
function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${
        import.meta.env.VITE_TMDB_API_KEY
      }&query=${query}`
    );
    const data = await res.json();
    setResults(data.results || []);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen dark:bg-gray-900">
      <form onSubmit={handleSearch} className="mb-6 flex justify-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-2 rounded-lg w-1/2 border outline-none"
          placeholder="Search for movies..."
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Search
        </button>
      </form>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
 export default Search;