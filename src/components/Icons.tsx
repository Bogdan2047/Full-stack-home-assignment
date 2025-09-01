import React from "react";

export const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <span style={{ fontSize: "18px" }}>{filled ? "★" : "☆"}</span>
);

export const PlusIcon: React.FC = () => (
  <span style={{ fontSize: "18px" }}>+</span>
);

export const EditIcon: React.FC = () => (
  <span style={{ fontSize: "16px" }}>✏️</span>
);

export const DeleteIcon: React.FC = () => (
  <span style={{ fontSize: "16px" }}>🗑️</span>
);

export const CloseIcon: React.FC = () => (
  <span style={{ fontSize: "20px" }}>×</span>
);

export const SearchIcon: React.FC = () => (
  <span style={{ fontSize: "16px" }}>🔍</span>
);
