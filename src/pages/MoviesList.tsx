import React, { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  loadUserMovies,
  searchMovies,
  createMovie,
  updateMovie,
  deleteMovie,
  toggleFavoritesFilter,
  clearError,
  clearSearchResults,
} from "../store/movies-slice";
import { Movie, MovieFormData } from "../types";
import { MovieCard } from "../components/MovieCard";
import { MovieForm } from "../components/MovieForm";
import { UsernameModal } from "../components/UsernameModal";
import { ConfirmModal } from "../components/ConfirmModal";
import { Modal } from "../components/Modal";
import {
  ResponsiveContainer,
  Header,
  ResponsiveHeaderContent,
  Title,
  ResponsiveSearchContainer,
  ResponsiveSearchInput,
  Button,
  ResponsiveMoviesGrid,
  LoadingSpinner,
  EmptyState,
} from "../components/styled";
import { StarIcon, PlusIcon, SearchIcon } from "../components/Icons";

export const MoviesList: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    movies,
    searchResults,
    currentUser,
    isLoading,
    error,
    showFavoritesOnly,
  } = useAppSelector((state) => state.movies);

  const [searchQuery, setSearchQuery] = useState("");
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [deletingMovie, setDeletingMovie] = useState<Movie | null>(null);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  // Load initial movies on component mount
  useEffect(() => {
    if (currentUser) {
      dispatch(
        loadUserMovies({
          username: currentUser,
          favoritesOnly: showFavoritesOnly,
        })
      );
    }
  }, [dispatch, currentUser, showFavoritesOnly]);

  // Handle search
  const handleSearch = async () => {
    if (searchQuery.trim()) {
      await dispatch(searchMovies(searchQuery.trim()));
    } else {
      dispatch(clearSearchResults());
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Handle username submission
  const handleUsernameSubmit = async (username: string) => {
    dispatch(loadUserMovies({ username, favoritesOnly: showFavoritesOnly }));
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  // Handle add movie
  const handleAddMovie = () => {
    if (!currentUser) {
      setShowUsernameModal(true);
      setPendingAction(() => setShowAddModal(true));
      return;
    }
    setShowAddModal(true);
  };

  const handleAddMovieSubmit = async (movieData: MovieFormData) => {
    if (currentUser) {
      await dispatch(createMovie({ username: currentUser, movieData }));
      setShowAddModal(false);
    }
  };

  // Handle edit movie
  const handleEditMovie = (movie: Movie) => {
    if (!currentUser) {
      setShowUsernameModal(true);
      setPendingAction(() => {
        setEditingMovie(movie);
        setShowEditModal(true);
      });
      return;
    }
    setEditingMovie(movie);
    setShowEditModal(true);
  };

  const handleEditMovieSubmit = async (movieData: MovieFormData) => {
    if (editingMovie?.id) {
      await dispatch(updateMovie({ id: editingMovie.id, movieData }));
      setShowEditModal(false);
      setEditingMovie(null);
    }
  };

  // Handle delete movie
  const handleDeleteMovie = (movie: Movie) => {
    if (!currentUser) {
      setShowUsernameModal(true);
      setPendingAction(() => {
        setDeletingMovie(movie);
        setShowDeleteModal(true);
      });
      return;
    }
    setDeletingMovie(movie);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingMovie?.id) {
      await dispatch(deleteMovie(deletingMovie.id));
      setDeletingMovie(null);
    }
  };

  // Handle favorites filter
  const handleToggleFavorites = () => {
    if (!currentUser) {
      setShowUsernameModal(true);
      setPendingAction(() => dispatch(toggleFavoritesFilter()));
      return;
    }
    dispatch(toggleFavoritesFilter());
  };

  // Clear error when component unmounts or error changes
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const displayMovies = searchResults.length > 0 ? searchResults : movies;
  const isSearchMode = searchResults.length > 0;

  return (
    <>
      <Header>
        <ResponsiveContainer>
          <ResponsiveHeaderContent>
            <Title>Movies App</Title>
            <ResponsiveSearchContainer>
              <ResponsiveSearchInput
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearchKeyPress}
              />
              <Button onClick={handleSearch} disabled={!searchQuery.trim()}>
                <SearchIcon />
                Search
              </Button>
            </ResponsiveSearchContainer>
          </ResponsiveHeaderContent>
        </ResponsiveContainer>
      </Header>

      <ResponsiveContainer>
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <Button onClick={handleAddMovie}>
            <PlusIcon />
            Add Movie
          </Button>
          <Button
            $variant={showFavoritesOnly ? "primary" : "secondary"}
            onClick={handleToggleFavorites}
          >
            <StarIcon filled={showFavoritesOnly} />
            {showFavoritesOnly ? "Show All" : "Favorites Only"}
          </Button>
          {isSearchMode && (
            <Button
              $variant="secondary"
              onClick={() => {
                setSearchQuery("");
                dispatch(clearSearchResults());
              }}
            >
              Clear Search
            </Button>
          )}
        </div>

        {error && (
          <div
            style={{
              background: "#f8d7da",
              color: "#721c24",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
            }}
          >
            {error}
          </div>
        )}

        {isLoading ? (
          <LoadingSpinner />
        ) : displayMovies.length > 0 ? (
          <ResponsiveMoviesGrid>
            {displayMovies.map((movie) => {
              // Only render MovieCard for actual Movie objects (not OMDB search results)
              if ("id" in movie) {
                return (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onEdit={handleEditMovie}
                    onDelete={handleDeleteMovie}
                  />
                );
              }
              return null;
            })}
          </ResponsiveMoviesGrid>
        ) : (
          <EmptyState>
            <h3>No movies found</h3>
            <p>
              {isSearchMode
                ? "Try a different search term or add a new movie."
                : showFavoritesOnly
                ? "You have no favorite movies yet."
                : "Start by adding your first movie!"}
            </p>
          </EmptyState>
        )}
      </ResponsiveContainer>

      {/* Username Modal */}
      <UsernameModal
        isOpen={showUsernameModal}
        onClose={() => {
          setShowUsernameModal(false);
          setPendingAction(null);
        }}
        onSubmit={handleUsernameSubmit}
      />

      {/* Add Movie Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Movie"
      >
        <MovieForm
          onSubmit={handleAddMovieSubmit}
          onCancel={() => setShowAddModal(false)}
          isLoading={isLoading}
        />
      </Modal>

      {/* Edit Movie Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingMovie(null);
        }}
        title="Edit Movie"
      >
        <MovieForm
          initialData={editingMovie || undefined}
          onSubmit={handleEditMovieSubmit}
          onCancel={() => {
            setShowEditModal(false);
            setEditingMovie(null);
          }}
          isLoading={isLoading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeletingMovie(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Movie"
        message={`Are you sure you want to delete "${deletingMovie?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        $variant="danger"
      />
    </>
  );
};
