"use client";
import Link from "next/link";
import { Movie, getImageUrl } from "../lib/tmdb";

interface MovieCardProps {
  movie: Movie;
  onFavorite?: (movie: Movie) => void;
  isFavorite?: boolean;
}

export default function MovieCard({ movie, onFavorite, isFavorite }: MovieCardProps) {
  const imageUrl = getImageUrl(movie.poster_path);
  const year = movie.release_date?.split("-")[0] || "N/A";
  const rating = movie.vote_average?.toFixed(1) || "N/A";

  return (
    <div
      style={{
        backgroundColor: "#0a1628",
        borderRadius: "12px",
        overflow: "hidden",
        border: "1px solid #152844",
        transition: "transform 0.2s, border-color 0.2s",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.borderColor = "#00c896";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.borderColor = "#152844";
      }}
    >
      <Link href={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
        <div style={{ position: "relative", aspectRatio: "2/3", backgroundColor: "#0f1f3d" }}>
          {imageUrl ? (
           <img
  src={imageUrl}
  alt={movie.title}
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    top: 0,
    left: 0,
  }}
/>
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#4b5563",
                fontSize: "14px",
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

      {onFavorite && (
        <button
          onClick={() => onFavorite(movie)}
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            backgroundColor: isFavorite ? "#00c896" : "rgba(5,13,31,0.8)",
            border: "1px solid #00c896",
            borderRadius: "50%",
            width: "32px",
            height: "32px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            color: isFavorite ? "#050d1f" : "#00c896",
            fontWeight: 700,
            transition: "all 0.2s",
          }}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? "saved" : "+"}
        </button>
      )}
    </div>
  );
}