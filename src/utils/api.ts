import { Movie, OMDBSearchResult, OMDBMovie, MovieFormData } from "../types";

const API_BASE_URL = "/api/movies";

export const api = {
  // Search movies from OMDB
  searchMovies: async (query: string): Promise<OMDBSearchResult> => {
    const response = await fetch(
      `${API_BASE_URL}/search?query=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      throw new Error("Failed to search movies");
    }
    return response.json();
  },

  // Get movie details from OMDB
  getMovieDetails: async (imdbId: string): Promise<OMDBMovie> => {
    const response = await fetch(`${API_BASE_URL}/details/${imdbId}`);
    if (!response.ok) {
      throw new Error("Failed to get movie details");
    }
    return response.json();
  },

  // Get movie by ID from local database
  getMovieById: async (id: number): Promise<Movie | null> => {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error("Failed to get movie");
    }
    return response.json();
  },

  // Get user's movies
  getUserMovies: async (
    username: string,
    favoritesOnly: boolean = false
  ): Promise<Movie[]> => {
    const response = await fetch(
      `${API_BASE_URL}/user/${encodeURIComponent(
        username
      )}?favorites=${favoritesOnly}`
    );
    if (!response.ok) {
      throw new Error("Failed to get user movies");
    }
    return response.json();
  },

  // Create a new movie
  createMovie: async (
    username: string,
    movieData: MovieFormData
  ): Promise<Movie> => {
    const response = await fetch(`${API_BASE_URL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, ...movieData }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to create movie");
    }

    return response.json();
  },

  // Update a movie
  updateMovie: async (
    id: number,
    movieData: Partial<MovieFormData>
  ): Promise<Movie> => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movieData),
    });

    if (!response.ok) {
      throw new Error("Failed to update movie");
    }

    return response.json();
  },

  // Delete a movie
  deleteMovie: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete movie");
    }
  },

  // Toggle favorite status
  toggleFavorite: async (id: number): Promise<Movie> => {
    const response = await fetch(`${API_BASE_URL}/${id}/favorite`, {
      method: "PATCH",
    });

    if (!response.ok) {
      throw new Error("Failed to toggle favorite");
    }

    return response.json();
  },
};
