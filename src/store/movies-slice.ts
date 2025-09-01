import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Movie, OMDBSearchResult, MovieFormData } from '../types';
import { api } from '../utils/api';

interface MoviesState {
  movies: Movie[];
  searchResults: OMDBSearchResult['Search'];
  currentUser: string | null;
  isLoading: boolean;
  error: string | null;
  showFavoritesOnly: boolean;
}

const initialState: MoviesState = {
  movies: [],
  searchResults: [],
  currentUser: null,
  isLoading: false,
  error: null,
  showFavoritesOnly: false,
};

// Async thunks
export const searchMovies = createAsyncThunk(
  'movies/searchMovies',
  async (query: string) => {
    const response = await api.searchMovies(query);
    return response;
  }
);

export const loadUserMovies = createAsyncThunk(
  'movies/loadUserMovies',
  async ({ username, favoritesOnly }: { username: string; favoritesOnly: boolean }) => {
    const movies = await api.getUserMovies(username, favoritesOnly);
    return { movies, username };
  }
);

export const createMovie = createAsyncThunk(
  'movies/createMovie',
  async ({ username, movieData }: { username: string; movieData: MovieFormData }) => {
    const movie = await api.createMovie(username, movieData);
    return { movie, username };
  }
);

export const updateMovie = createAsyncThunk(
  'movies/updateMovie',
  async ({ id, movieData }: { id: number; movieData: Partial<MovieFormData> }) => {
    const movie = await api.updateMovie(id, movieData);
    return movie;
  }
);

export const deleteMovie = createAsyncThunk(
  'movies/deleteMovie',
  async (id: number) => {
    await api.deleteMovie(id);
    return id;
  }
);

export const toggleFavorite = createAsyncThunk(
  'movies/toggleFavorite',
  async (id: number) => {
    const movie = await api.toggleFavorite(id);
    return movie;
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<string>) => {
      state.currentUser = action.payload;
    },
    clearCurrentUser: (state) => {
      state.currentUser = null;
      state.movies = [];
    },
    toggleFavoritesFilter: (state) => {
      state.showFavoritesOnly = !state.showFavoritesOnly;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Search movies
      .addCase(searchMovies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.searchResults = action.payload.Search || [];
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to search movies';
      })
      // Load user movies
      .addCase(loadUserMovies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadUserMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies = action.payload.movies;
        state.currentUser = action.payload.username;
      })
      .addCase(loadUserMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to load movies';
      })
      // Create movie
      .addCase(createMovie.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createMovie.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies.push(action.payload.movie);
      })
      .addCase(createMovie.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to create movie';
      })
      // Update movie
      .addCase(updateMovie.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateMovie.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.movies.findIndex(movie => movie.id === action.payload.id);
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      })
      .addCase(updateMovie.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to update movie';
      })
      // Delete movie
      .addCase(deleteMovie.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies = state.movies.filter(movie => movie.id !== action.payload);
      })
      .addCase(deleteMovie.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to delete movie';
      })
      // Toggle favorite
      .addCase(toggleFavorite.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.movies.findIndex(movie => movie.id === action.payload.id);
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to toggle favorite';
      });
  },
});

export const {
  setCurrentUser,
  clearCurrentUser,
  toggleFavoritesFilter,
  clearError,
  clearSearchResults,
} = moviesSlice.actions;

export default moviesSlice.reducer;
