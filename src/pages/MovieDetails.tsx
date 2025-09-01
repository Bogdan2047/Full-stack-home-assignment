import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { api } from "../utils/api";
import { Movie, OMDBMovie } from "../types";
import { formatMovieTitle } from "../utils/string-utils";
import {
  ResponsiveContainer,
  Header,
  ResponsiveHeaderContent,
  Title,
  Button,
  LoadingSpinner,
  MoviePoster,
  MovieContent,
  MovieTitle,
  MovieInfo,
} from "../components/styled";
import { StarIcon } from "../components/Icons";

export const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [omdbMovie, setOmdbMovie] = useState<OMDBMovie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovieDetails = async () => {
      if (!id) {
        setError("Movie ID is required");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // Try to get movie from local database first
        const localMovie = await api.getMovieById(parseInt(id));

        if (localMovie) {
          setMovie(localMovie);

          // If we have an IMDB ID, get additional details from OMDB
          if (localMovie.imdbID) {
            try {
              const omdbDetails = await api.getMovieDetails(localMovie.imdbID);
              setOmdbMovie(omdbDetails);
            } catch (omdbError) {
              console.warn("Failed to load OMDB details:", omdbError);
            }
          }
        } else {
          setError("Movie not found");
        }
      } catch (err) {
        setError("Failed to load movie details");
        console.error("Error loading movie:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovieDetails();
  }, [id]);

  const handleBack = () => {
    navigate("/");
  };

  if (isLoading) {
    return (
      <>
        <Header>
          <ResponsiveContainer>
            <ResponsiveHeaderContent>
              <Title>Movie Details</Title>
              <Button onClick={handleBack}>← Back to Movies</Button>
            </ResponsiveHeaderContent>
          </ResponsiveContainer>
        </Header>
        <ResponsiveContainer>
          <LoadingSpinner />
        </ResponsiveContainer>
      </>
    );
  }

  if (error || !movie) {
    return (
      <>
        <Header>
          <ResponsiveContainer>
            <ResponsiveHeaderContent>
              <Title>Movie Details</Title>
              <Button onClick={handleBack}>← Back to Movies</Button>
            </ResponsiveHeaderContent>
          </ResponsiveContainer>
        </Header>
        <ResponsiveContainer>
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#666",
            }}
          >
            <h3>Error</h3>
            <p>{error || "Movie not found"}</p>
            <Button onClick={handleBack} style={{ marginTop: "20px" }}>
              Back to Movies
            </Button>
          </div>
        </ResponsiveContainer>
      </>
    );
  }

  return (
    <>
      <Header>
        <ResponsiveContainer>
          <ResponsiveHeaderContent>
            <Title>Movie Details</Title>
            <Button onClick={handleBack}>← Back to Movies</Button>
          </ResponsiveHeaderContent>
        </ResponsiveContainer>
      </Header>

      <ResponsiveContainer>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "300px 1fr",
            gap: "40px",
            marginTop: "30px",
          }}
        >
          <div>
            <MoviePoster posterUrl={movie.poster || omdbMovie?.Poster}>
              {!movie.poster &&
                !omdbMovie?.Poster &&
                formatMovieTitle(movie.title)}
            </MoviePoster>
          </div>

          <MovieContent>
            <MovieTitle>{formatMovieTitle(movie.title)}</MovieTitle>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              {movie.isFavorite && <StarIcon filled={true} />}
              <span style={{ color: "#666" }}>
                {movie.year} • {movie.runtime}
              </span>
            </div>

            <MovieInfo>
              <p>
                <strong>Genre:</strong> {movie.genre}
              </p>
              <p>
                <strong>Director:</strong> {movie.director}
              </p>

              {omdbMovie?.Plot && (
                <div style={{ marginTop: "20px" }}>
                  <h4>Plot</h4>
                  <p style={{ lineHeight: "1.6", color: "#666" }}>
                    {omdbMovie.Plot}
                  </p>
                </div>
              )}

              {omdbMovie && (
                <div style={{ marginTop: "20px" }}>
                  <h4>Additional Information</h4>
                  <p>
                    <strong>IMDB ID:</strong> {omdbMovie.imdbID}
                  </p>
                  {omdbMovie.imdbRating && (
                    <p>
                      <strong>IMDB Rating:</strong> {omdbMovie.imdbRating}/10
                    </p>
                  )}
                  {omdbMovie.Awards && (
                    <p>
                      <strong>Awards:</strong> {omdbMovie.Awards}
                    </p>
                  )}
                  {omdbMovie.Language && (
                    <p>
                      <strong>Language:</strong> {omdbMovie.Language}
                    </p>
                  )}
                  {omdbMovie.Country && (
                    <p>
                      <strong>Country:</strong> {omdbMovie.Country}
                    </p>
                  )}
                </div>
              )}
            </MovieInfo>
          </MovieContent>
        </div>
      </ResponsiveContainer>
    </>
  );
};
