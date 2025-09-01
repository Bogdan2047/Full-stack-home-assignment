import React from "react";
import { useForm } from "react-hook-form";
import { MovieFormData } from "../types";
import { validateYear } from "../utils/string-utils";
import {
  Form,
  FormGroup,
  Label,
  Input,
  ErrorMessage,
  FormActions,
  Button,
} from "./styled";

interface MovieFormProps {
  initialData?: Partial<MovieFormData>;
  onSubmit: (data: MovieFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const MovieForm: React.FC<MovieFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MovieFormData>({
    defaultValues: initialData,
  });

  const validateTitle = (value: string) => {
    if (!value || value.trim().length === 0) {
      return "Title is required";
    }
    if (value.trim().length < 3) {
      return "Title must be at least 3 characters long";
    }
    return true;
  };

  const validateYearField = (value: string) => {
    if (!value || value.trim().length === 0) {
      return "Year is required";
    }
    if (!validateYear(value)) {
      return "Please enter a valid year between 1888 and next year";
    }
    return true;
  };

  const validateRequired = (value: string) => {
    if (!value || value.trim().length === 0) {
      return "This field is required";
    }
    if (value.trim().length < 3) {
      return "Must be at least 3 characters long";
    }
    return true;
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormGroup>
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          type="text"
          style={{ color: "black" }}
          className={errors.title ? "error" : ""}
          {...register("title", { validate: validateTitle })}
          placeholder="Enter movie title"
        />
        {errors.title && <ErrorMessage>{errors.title.message}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label htmlFor="year">Year *</Label>
        <Input
          id="year"
          type="text"
          style={{ color: "black" }}
          className={errors.year ? "error" : ""}
          {...register("year", { validate: validateYearField })}
          placeholder="Enter year (e.g., 2023)"
        />
        {errors.year && <ErrorMessage>{errors.year.message}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label htmlFor="runtime">Runtime *</Label>
        <Input
          id="runtime"
          type="text"
          style={{ color: "black" }}
          className={errors.runtime ? "error" : ""}
          {...register("runtime", { validate: validateRequired })}
          placeholder="Enter runtime (e.g., 120 min)"
        />
        {errors.runtime && (
          <ErrorMessage>{errors.runtime.message}</ErrorMessage>
        )}
      </FormGroup>

      <FormGroup>
        <Label htmlFor="genre">Genre *</Label>
        <Input
          id="genre"
          type="text"
          style={{ color: "black" }}
          className={errors.genre ? "error" : ""}
          {...register("genre", { validate: validateRequired })}
          placeholder="Enter genre (e.g., Action, Drama, Sci-Fi)"
        />
        {errors.genre && <ErrorMessage>{errors.genre.message}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label htmlFor="director">Director *</Label>
        <Input
          id="director"
          type="text"
          style={{ color: "black" }}
          className={errors.director ? "error" : ""}
          {...register("director", { validate: validateRequired })}
          placeholder="Enter director name"
        />
        {errors.director && (
          <ErrorMessage>{errors.director.message}</ErrorMessage>
        )}
      </FormGroup>

      <FormActions>
        <Button
          type="button"
          $variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </FormActions>
    </Form>
  );
};
