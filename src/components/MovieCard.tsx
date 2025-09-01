import React from "react";
import { useNavigate } from "react-router-dom";
import { Movie } from "../types";
import { formatMovieTitle } from "../utils/string-utils";
import { useAppDispatch } from "../hooks/redux";
import { toggleFavorite } from "../store/movies-slice";
import {
  MovieCard as StyledMovieCard,
  MoviePoster,
  MovieContent,
  MovieTitle,
  MovieInfo,
  MovieActions,
  IconButton,
  FavoriteButton,
} from "./styled";
import { StarIcon, EditIcon, DeleteIcon } from "./Icons";

interface MovieCardProps {
  movie: Movie;
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onEdit,
  onDelete,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleToggleFavorite = () => {
    if (movie.id) {
      dispatch(toggleFavorite(movie.id));
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(movie);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(movie);
  };

  const handleCardClick = () => {
    if (movie.id) {
      navigate(`/movie/${movie.id}`);
    }
  };

  return (
    <StyledMovieCard onClick={handleCardClick}>
      <MoviePoster posterUrl={movie.poster}>
        {(!movie.poster || movie.poster === "N/A") &&
          formatMovieTitle(movie.title)}
      </MoviePoster>
      <MovieContent>
        <MovieTitle>{formatMovieTitle(movie.title)}</MovieTitle>
        <MovieInfo>
          <p>
            <strong>Year:</strong> {movie.year}
          </p>
          <p>
            <strong>Runtime:</strong> {movie.runtime}
          </p>
          <p>
            <strong>Genre:</strong> {movie.genre}
          </p>
          <p>
            <strong>Director:</strong> {movie.director}
          </p>
        </MovieInfo>
        <MovieActions>
          <FavoriteButton
            isFavorite={movie.isFavorite || false}
            onClick={handleToggleFavorite}
            title={
              movie.isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <StarIcon filled={movie.isFavorite || false} />
          </FavoriteButton>
          <IconButton onClick={handleEdit} title="Edit movie">
            <EditIcon />
          </IconButton>
          <IconButton
            $variant="danger"
            onClick={handleDelete}
            title="Delete movie"
          >
            <DeleteIcon />
          </IconButton>
        </MovieActions>
      </MovieContent>
    </StyledMovieCard>
  );
};
