import React from "react";
import { Modal } from "./Modal";
import { ConfirmModalContent, ConfirmActions, Button } from "./styled";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  $variant?: "danger" | "warning";
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  $variant = "danger",
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <ConfirmModalContent>
        <p>{message}</p>
        <ConfirmActions>
          <Button $variant="secondary" onClick={onClose}>
            {cancelText}
          </Button>
          <Button $variant={$variant} onClick={handleConfirm}>
            {confirmText}
          </Button>
        </ConfirmActions>
      </ConfirmModalContent>
    </Modal>
  );
};
