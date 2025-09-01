export interface Movie {
  id?: number;
  title: string;
  year: string;
  runtime: string;
  genre: string;
  director: string;
  imdbID?: string;
  poster?: string;
  plot?: string;
  isFavorite?: boolean;
  userId?: number;
}

export interface OMDBMovie {
  Title: string;
  Year: string;
  Runtime: string;
  Genre: string;
  Director: string;
  imdbID: string;
  Poster: string;
  Plot: string;
  Response: string;
  imdbRating?: string;
  Awards?: string;
  Language?: string;
  Country?: string;
}

export interface OMDBSearchResult {
  Search: Array<{
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
  }>;
  totalResults: string;
  Response: string;
}

export interface User {
  id?: number;
  username: string;
  createdAt?: Date;
}

export interface MovieFormData {
  title: string;
  year: string;
  runtime: string;
  genre: string;
  director: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
