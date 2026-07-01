"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Movie, getImageUrl } from "../../lib/tmdb";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("movie-nare-favorites");
    const ids: number[] = stored ? JSON.parse(stored) : [];
    const storedMovies = localStorage.getItem("movie-nare-favorite-movies");
    const allMovies: Movie[] = storedMovies ? JSON.parse(storedMovies) : [];
    const filtered = allMovies.filter((m) => ids.includes(m.id));
    setFavorites(filtered);
    setLoaded(true);
  }, []);

  const removeFavorite = (id: number) => {
    const stored = localStorage.getItem("movie-nare-favorites");
    const ids: number[] = stored ? JSON.parse(stored) : [];
    const updated = ids.filter((favId) => favId !== id);
    localStorage.setItem("movie-nare-favorites", JSON.stringify(updated));
    setFavorites((prev) => prev.filter((m) => m.id !== id));
  };

  if (!loaded) {
    return (
      <div style={{ textAlign: "center", padding: "80px 0", color: "#6b7280" }}>
        Loading...
      </div>
    );
  }

  return (
    <div>
      <h1
        style={{
          fontSize: "32px",
          fontWeight: 800,
          marginBottom: "8px",
        }}
      >
        <span style={{ color: "#f5c518" }}>My </span>
        <span style={{ color: "#00c896" }}>Favorites</span>
      </h1>
      <p style={{ color: "#6b7280", marginBottom: "32px", fontSize: "14px" }}>
        {favorites.length} saved movie{favorites.length !== 1 ? "s" : ""}
      </p>

      {favorites.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "80px 0",
            color: "#6b7280",
          }}
        >
          <p style={{ fontSize: "18px", marginBottom: "8px" }}>
            No favorites saved yet
          </p>
          <p style={{ fontSize: "14px", marginBottom: "24px" }}>
            Go back and press the + button on any movie to save it here
          </p>
          <Link
            href="/"
            style={{
              backgroundColor: "#00c896",
              color: "#050d1f",
              padding: "12px 24px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "20px",
          }}
        >
          {favorites.map((movie) => {
            const imageUrl = getImageUrl(movie.poster_path);
            const year = movie.release_date?.split("-")[0] || "N/A";
            const rating = movie.vote_average?.toFixed(1) || "N/A";

            return (
              <div
                key={movie.id}
                style={{
                  backgroundColor: "#0a1628",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid #152844",
                  position: "relative",
                }}
              >
                <Link href={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
                  <div style={{ position: "relative", aspectRatio: "2/3" }}>
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={movie.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          backgroundColor: "#0f1f3d",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#4b5563",
                        }}
                      >
                        No Image
                      </div>
                    )}
                    <div
                      style={{
                        position: "absolute",
                        top: "8px",
                        left: "8px",
                        backgroundColor: "#f5c518",
                        color: "#050d1f",
                        fontWeight: 700,
                        fontSize: "12px",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      {rating}
                    </div>
                  </div>
                  <div style={{ padding: "12px" }}>
                    <h3
                      style={{
                        color: "#ffffff",
                        fontWeight: 600,
                        fontSize: "14px",
                        marginBottom: "4px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {movie.title}
                    </h3>
                    <p style={{ color: "#6b7280", fontSize: "12px" }}>{year}</p>
                  </div>
                </Link>

                <button
                  onClick={() => removeFavorite(movie.id)}
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    backgroundColor: "#ef4444",
                    border: "none",
                    borderRadius: "50%",
                    width: "32px",
                    height: "32px",
                    cursor: "pointer",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Remove from favorites"
                >
                  x
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}