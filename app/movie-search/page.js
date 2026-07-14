"use client";

import { useState } from "react";

export default function MovieSearchPage() {
  const [movieName, setMovieName] = useState("");
  const [movies, setMovies] = useState([]);

const searchMovie = async () => {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=cb7eaa90&s=${movieName}`
  );

  const data = await response.json();

  setMovies(data.Search || []);
};
  return (
    <div>
      <h1>Movie Search App</h1>

      <input
        type="text"
        placeholder="Search Movie"
        value={movieName}
        onChange={(e) => setMovieName(e.target.value)}
      />

      <button onClick={searchMovie}>Search</button>

    <div>
  {movies.map((movie) => (
    <div key={movie.imdbID}>
      <h2>{movie.Title}</h2>

      <p>{movie.Year}</p>

      <img
        src={movie.Poster}
        alt={movie.Title}
        width="200"
      />
    </div>
  ))}
</div>
  
</div>

  );
}