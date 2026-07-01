import { getMovieDetails, getImageUrl } from "../../../lib/tmdb";
import Link from "next/link";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = await getMovieDetails(Number(id));

  const backdropUrl = getImageUrl(movie.backdrop_path, "original");
  const posterUrl = getImageUrl(movie.poster_path, "w500");
  const year = movie.release_date?.split("-")[0] || "N/A";
  const rating = movie.vote_average?.toFixed(1) || "N/A";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "N/A";
  const cast = movie.credits?.cast?.slice(0, 8) || [];

  return (
    <div>
      {backdropUrl && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: -1,
            backgroundImage: `url(${backdropUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.15)",
          }}
        />
      )}

      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          color: "#00c896",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: "14px",
          marginBottom: "32px",
        }}
      >
        Back to Home
      </Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: "40px",
          alignItems: "start",
        }}
      >
        <div>
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={movie.title}
              style={{
                width: "100%",
                borderRadius: "12px",
                border: "2px solid #152844",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                aspectRatio: "2/3",
                backgroundColor: "#0a1628",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#4b5563",
              }}
            >
              No Image
            </div>
          )}
        </div>

        <div>
          <h1
            style={{
              fontSize: "clamp(24px, 4vw, 40px)",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "8px",
            }}
          >
            {movie.title}
          </h1>

          {movie.tagline && (
            <p
              style={{
                color: "#00c896",
                fontStyle: "italic",
                fontSize: "16px",
                marginBottom: "20px",
              }}
            >
              {movie.tagline}
            </p>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                backgroundColor: "#f5c518",
                color: "#050d1f",
                fontWeight: 700,
                fontSize: "14px",
                padding: "4px 12px",
                borderRadius: "6px",
              }}
            >
              {rating} / 10
            </span>
            <span
              style={{
                backgroundColor: "#0a1628",
                border: "1px solid #152844",
                color: "#d1d5db",
                fontSize: "14px",
                padding: "4px 12px",
                borderRadius: "6px",
              }}
            >
              {year}
            </span>
            <span
              style={{
                backgroundColor: "#0a1628",
                border: "1px solid #152844",
                color: "#d1d5db",
                fontSize: "14px",
                padding: "4px 12px",
                borderRadius: "6px",
              }}
            >
              {runtime}
            </span>
            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                style={{
                  backgroundColor: "#0f1f3d",
                  border: "1px solid #1a73e8",
                  color: "#1a73e8",
                  fontSize: "13px",
                  padding: "4px 12px",
                  borderRadius: "6px",
                }}
              >
                {genre.name}
              </span>
            ))}
          </div>

          <div style={{ marginBottom: "32px" }}>
            <h2
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "12px",
                borderLeft: "4px solid #1a73e8",
                paddingLeft: "12px",
              }}
            >
              Overview
            </h2>
            <p
              style={{
                color: "#9ca3af",
                lineHeight: "1.8",
                fontSize: "15px",
              }}
            >
              {movie.overview || "No overview available."}
            </p>
          </div>

          {cast.length > 0 && (
            <div>
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: "16px",
                  borderLeft: "4px solid #00c896",
                  paddingLeft: "12px",
                }}
              >
                Top Cast
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
                  gap: "12px",
                }}
              >
                {cast.map((member) => (
                  <div
                    key={member.id}
                    style={{
                      backgroundColor: "#0a1628",
                      border: "1px solid #152844",
                      borderRadius: "8px",
                      overflow: "hidden",
                      textAlign: "center",
                    }}
                  >
                    {member.profile_path ? (
                      <img
                        src={getImageUrl(member.profile_path, "w185") || ""}
                        alt={member.name}
                        style={{ width: "100%", aspectRatio: "2/3", objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          aspectRatio: "2/3",
                          backgroundColor: "#0f1f3d",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#4b5563",
                          fontSize: "12px",
                        }}
                      >
                        No Photo
                      </div>
                    )}
                    <div style={{ padding: "8px" }}>
                      <p
                        style={{
                          color: "#ffffff",
                          fontSize: "12px",
                          fontWeight: 600,
                          marginBottom: "2px",
                        }}
                      >
                        {member.name}
                      </p>
                      <p style={{ color: "#6b7280", fontSize: "11px" }}>
                        {member.character}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}