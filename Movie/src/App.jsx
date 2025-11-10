// src/App.jsx
import { useState } from "react";
import Home from "./pages/Home";
import Search from "./pages/Search";


export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">
        <h1 className="text-xl font-bold">🎥 Movie Discovery</h1>
        <div className="flex gap-4">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("search")}>Search</button>
        </div>
      </nav>

      {page === "home" ? <Home /> : <Search />}
    </>
  );
}
