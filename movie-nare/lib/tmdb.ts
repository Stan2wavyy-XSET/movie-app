const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
};

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
}

export interface MovieResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
  page: number;
}

export interface MovieDetails extends Movie {
  runtime: number;
  tagline: string;
  credits: {
    cast: {
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }[];
  };
}

export async function getPopularMovies(page = 1): Promise<MovieResponse> {
  const res = await fetch(
    `${BASE_URL}/movie/popular?language=en-US&page=${page}`,
    { headers, next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error("Failed to fetch popular movies");
  return res.json();
}

export async function searchMovies(
  query: string,
  page = 1
): Promise<MovieResponse> {
  const res = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(
      query
    )}&language=en-US&page=${page}`,
    { headers, next: { revalidate: 0 } }
  );
  if (!res.ok) throw new Error("Failed to search movies");
  return res.json();
}

export async function getMovieDetails(id: number): Promise<MovieDetails> {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?language=en-US&append_to_response=credits`,
    { headers, next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error("Failed to fetch movie details");
  return res.json();
}

export function getImageUrl(
  path: string | null,
  size = "w500"
): string | null {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
}