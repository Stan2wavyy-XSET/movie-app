import { getPopularMovies, searchMovies } from "../lib/tmdb";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import FavoritesWrapper from "../components/FavoritesWrapper";

interface HomeProps {
  searchParams: Promise<{ search?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const query = params.search || "";

  const data = query
    ? await searchMovies(query)
    : await getPopularMovies();

  const movies = data.results || [];

  return (
    <div>
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
          padding: "40px 0 20px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 800,
            marginBottom: "8px",
          }}
        >
          <span style={{ color: "#f5c518" }}>Discover </span>
          <span style={{ color: "#00c896" }}>Great Movies</span>
        </h1>
        <p style={{ color: "#6b7280", fontSize: "16px", marginBottom: "32px" }}>
          Browse popular titles or search for something specific
        </p>
        <SearchBar />
      </div>

      {query && (
        <p style={{ color: "#6b7280", marginBottom: "24px", fontSize: "14px" }}>
          Showing results for{" "}
          <span style={{ color: "#f5c518", fontWeight: 600 }}>"{query}"</span>
          {" "}— {movies.length} movies found
        </p>
      )}

      {!query && (
        <h2
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: "24px",
            borderLeft: "4px solid #1a73e8",
            paddingLeft: "12px",
          }}
        >
          Popular Movies
        </h2>
      )}

      {movies.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: "#6b7280" }}>
          <p style={{ fontSize: "18px" }}>No movies found for "{query}"</p>
          <p style={{ fontSize: "14px", marginTop: "8px" }}>Try a different search term</p>
        </div>
      ) : (
        <FavoritesWrapper movies={movies} />
      )}
    </div>
  );
}