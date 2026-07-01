"use client";

import { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import { Movie } from "../lib/tmdb";

interface FavoritesWrapperProps {
  movies: Movie[];
}

export default function FavoritesWrapper({ movies }: FavoritesWrapperProps) {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("movie-nare-favorites");
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

 const toggleFavorite = (movie: Movie) => {
  setFavorites((prev) => {
    const updated = prev.includes(movie.id)
      ? prev.filter((id) => id !== movie.id)
      : [...prev, movie.id];
    localStorage.setItem("movie-nare-favorites", JSON.stringify(updated));

    const storedMovies = localStorage.getItem("movie-nare-favorite-movies");
    const allMovies: Movie[] = storedMovies ? JSON.parse(storedMovies) : [];
    const movieExists = allMovies.find((m) => m.id === movie.id);
    if (!movieExists) {
      localStorage.setItem(
        "movie-nare-favorite-movies",
        JSON.stringify([...allMovies, movie])
      );
    }
    return updated;
  });
};

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "20px",
      }}
    >
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onFavorite={toggleFavorite}
          isFavorite={favorites.includes(movie.id)}
        />
      ))}
    </div>
  );
}