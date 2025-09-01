import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "./Modal";
import {
  UsernameModalContent,
  Form,
  FormGroup,
  Label,
  Input,
  ErrorMessage,
  Button,
} from "./styled";

interface UsernameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (username: string) => void;
}

interface FormData {
  username: string;
}

export const UsernameModal: React.FC<UsernameModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const handleFormSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data.username.trim());
      reset();
      onClose();
    } catch (error) {
      console.error("Error submitting username:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Enter Username">
      <UsernameModalContent>
        <p>Please enter your username to continue:</p>
        <Form onSubmit={handleSubmit(handleFormSubmit)}>
          <FormGroup>
            <Label htmlFor="username">Username *</Label>
            <Input
              id="username"
              type="text"
              style={{ color: "black" }}
              className={errors.username ? "error" : ""}
              {...register("username", {
                required: "Username is required",
                minLength: {
                  value: 2,
                  message: "Username must be at least 2 characters long",
                },
                maxLength: {
                  value: 50,
                  message: "Username must be less than 50 characters",
                },
              })}
              placeholder="Enter your username"
              autoFocus
            />
            {errors.username && (
              <ErrorMessage>{errors.username.message}</ErrorMessage>
            )}
          </FormGroup>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Continue"}
          </Button>
        </Form>
      </UsernameModalContent>
    </Modal>
  );
};
