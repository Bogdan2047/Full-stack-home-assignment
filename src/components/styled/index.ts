import styled from "styled-components";

// Breakpoints for responsive design
const breakpoints = {
  mobile: "480px",
  tablet: "768px",
  desktop: "1024px",
  wide: "1200px",
};

// Media query helpers
const media = {
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  tablet: `@media (max-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.desktop})`,
  wide: `@media (min-width: ${breakpoints.wide})`,
};

// Layout components
export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;

  ${media.wide} {
    max-width: 1600px;
    padding: 0 40px;
  }

  ${media.tablet} {
    max-width: 100%;
    padding: 0 20px;
  }

  ${media.mobile} {
    padding: 0 15px;
  }
`;

export const Header = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px 0;
  margin-bottom: 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  ${media.tablet} {
    padding: 20px 0;
    margin-bottom: 30px;
  }

  ${media.mobile} {
    padding: 15px 0;
    margin-bottom: 20px;
  }
`;

export const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 30px;

  ${media.wide} {
    gap: 40px;
  }

  ${media.tablet} {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }

  ${media.mobile} {
    gap: 15px;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 3rem;
  font-weight: 800;
  background: linear-gradient(45deg, #ffffff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  ${media.tablet} {
    font-size: 2.5rem;
  }

  ${media.mobile} {
    font-size: 2rem;
  }
`;

export const SearchContainer = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
  flex-wrap: wrap;

  ${media.tablet} {
    width: 100%;
    justify-content: center;
    gap: 10px;
  }

  ${media.mobile} {
    flex-direction: column;
    width: 100%;
  }
`;

export const SearchInput = styled.input`
  padding: 15px 20px;
  border: none;
  border-radius: 30px;
  font-size: 16px;
  min-width: 400px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  color: black;

  &:focus {
    outline: none;
    box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }

  ${media.wide} {
    min-width: 500px;
  }

  ${media.desktop} {
    min-width: 350px;
  }

  ${media.tablet} {
    min-width: 280px;
    width: 100%;
    max-width: 400px;
  }

  ${media.mobile} {
    min-width: unset;
    width: 100%;
    padding: 12px 16px;
  }
`;

export const Button = styled.button<{
  $variant?: "primary" | "secondary" | "danger" | "warning";
  $size?: "small" | "medium" | "large";
}>`
  padding: ${({ $size }) => {
    switch ($size) {
      case "small":
        return "8px 16px";
      case "large":
        return "16px 32px";
      default:
        return "12px 24px";
    }
  }};
  border: none;
  border-radius: 30px;
  font-size: ${({ $size }) => {
    switch ($size) {
      case "small":
        return "14px";
      case "large":
        return "18px";
      default:
        return "16px";
    }
  }};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }

  ${({ $variant }) => {
    switch ($variant) {
      case "secondary":
        return `
          background: linear-gradient(135deg, #6c757d, #5a6268);
          color: white;
          &:hover {
            background: linear-gradient(135deg, #5a6268, #495057);
          }
        `;
      case "danger":
        return `
          background: linear-gradient(135deg, #dc3545, #c82333);
          color: white;
          &:hover {
            background: linear-gradient(135deg, #c82333, #bd2130);
          }
        `;
      case "warning":
        return `
          background: linear-gradient(135deg, #ffc107, #e0a800);
          color: #000;
          &:hover {
            background: linear-gradient(135deg, #e0a800, #d39e00);
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #007bff, #0056b3);
          color: white;
          &:hover {
            background: linear-gradient(135deg, #0056b3, #004085);
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  ${media.mobile} {
    padding: 10px 20px;
    font-size: 14px;
    width: 100%;
    justify-content: center;
  }
`;

export const IconButton = styled.button<{
  $variant?: "primary" | "secondary" | "danger";
  $size?: "small" | "medium" | "large";
}>`
  padding: ${({ $size }) => {
    switch ($size) {
      case "small":
        return "6px";
      case "large":
        return "12px";
      default:
        return "8px";
    }
  }};
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => {
    switch ($size) {
      case "small":
        return "32px";
      case "large":
        return "48px";
      default:
        return "40px";
    }
  }};
  height: ${({ $size }) => {
    switch ($size) {
      case "small":
        return "32px";
      case "large":
        return "48px";
      default:
        return "40px";
    }
  }};
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  }

  ${({ $variant }) => {
    switch ($variant) {
      case "secondary":
        return `
          background: linear-gradient(135deg, #6c757d, #5a6268);
          color: white;
          &:hover {
            background: linear-gradient(135deg, #5a6268, #495057);
          }
        `;
      case "danger":
        return `
          background: linear-gradient(135deg, #dc3545, #c82333);
          color: white;
          &:hover {
            background: linear-gradient(135deg, #c82333, #bd2130);
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #007bff, #0056b3);
          color: white;
          &:hover {
            background: linear-gradient(135deg, #0056b3, #004085);
          }
        `;
    }
  }}
`;

export const FavoriteButton = styled(IconButton)<{ isFavorite: boolean }>`
  background: ${({ isFavorite }) =>
    isFavorite
      ? "linear-gradient(135deg, #ffc107, #e0a800)"
      : "linear-gradient(135deg, #6c757d, #5a6268)"};
  color: ${({ isFavorite }) => (isFavorite ? "#000" : "white")};

  &:hover {
    background: ${({ isFavorite }) =>
      isFavorite
        ? "linear-gradient(135deg, #e0a800, #d39e00)"
        : "linear-gradient(135deg, #5a6268, #495057)"};
  }
`;

export const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 35px;
  margin-top: 40px;

  ${media.wide} {
    grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
    gap: 40px;
  }

  ${media.desktop} {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 30px;
  }

  ${media.tablet} {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 25px;
    margin-top: 30px;
  }

  ${media.mobile} {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 20px;
  }
`;

export const MovieCard = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }

  ${media.mobile} {
    border-radius: 15px;

    &:hover {
      transform: translateY(-4px);
    }
  }
`;

export const MoviePoster = styled.div<{ posterUrl?: string }>`
  height: 280px;
  background: ${({ posterUrl }) =>
    posterUrl && posterUrl !== "N/A"
      ? `url(${posterUrl}) center/cover`
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  padding: 20px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(0, 0, 0, 0.3), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  ${MovieCard}:hover &::before {
    opacity: 1;
  }

  ${media.wide} {
    height: 320px;
    font-size: 22px;
  }

  ${media.desktop} {
    height: 250px;
  }

  ${media.tablet} {
    height: 220px;
    font-size: 18px;
  }

  ${media.mobile} {
    height: 200px;
    font-size: 16px;
    padding: 15px;
  }
`;

export const MovieContent = styled.div`
  padding: 25px;

  ${media.tablet} {
    padding: 20px;
  }

  ${media.mobile} {
    padding: 15px;
  }
`;

export const MovieTitle = styled.h3`
  margin: 0 0 15px 0;
  font-size: 1.4rem;
  font-weight: 700;
  color: #333;
  line-height: 1.3;

  ${media.tablet} {
    font-size: 1.3rem;
    margin-bottom: 12px;
  }

  ${media.mobile} {
    font-size: 1.2rem;
    margin-bottom: 10px;
  }
`;

export const MovieInfo = styled.div`
  margin-bottom: 20px;

  p {
    margin: 8px 0;
    color: #666;
    font-size: 14px;
    line-height: 1.4;

    strong {
      color: #333;
      font-weight: 600;
    }
  }

  ${media.mobile} {
    margin-bottom: 15px;

    p {
      font-size: 13px;
      margin: 6px 0;
    }
  }
`;

export const MovieActions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;

  ${media.mobile} {
    gap: 8px;
    justify-content: center;
  }
`;

export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
  padding: 20px;

  ${media.mobile} {
    padding: 10px;
  }
`;

export const ModalContent = styled.div`
  background: white;
  border-radius: 20px;
  padding: 35px;
  max-width: 550px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  position: relative;

  ${media.tablet} {
    padding: 25px;
    max-width: 500px;
  }

  ${media.mobile} {
    padding: 20px;
    border-radius: 15px;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;

  h2 {
    margin: 0;
    color: #333;
    font-size: 1.8rem;
    font-weight: 700;
  }

  ${media.mobile} {
    margin-bottom: 20px;

    h2 {
      font-size: 1.5rem;
    }
  }
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #666;
  transition: color 0.3s ease;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;

  &:hover {
    color: #333;
    background: #f8f9fa;
  }

  ${media.mobile} {
    font-size: 24px;
    width: 35px;
    height: 35px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;

  ${media.mobile} {
    gap: 20px;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 16px;

  ${media.mobile} {
    font-size: 14px;
  }
`;

export const Input = styled.input`
  padding: 15px;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: #f8f9fa;

  &:focus {
    outline: none;
    border-color: #007bff;
    background: white;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }

  &.error {
    border-color: #dc3545;
    box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
  }

  ${media.mobile} {
    padding: 12px;
    font-size: 14px;
  }
`;

export const TextArea = styled.textarea`
  padding: 15px;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  font-size: 16px;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;
  background: #f8f9fa;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #007bff;
    background: white;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }

  &.error {
    border-color: #dc3545;
    box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
  }

  ${media.mobile} {
    padding: 12px;
    font-size: 14px;
    min-height: 100px;
  }
`;

export const ErrorMessage = styled.span`
  color: #dc3545;
  font-size: 14px;
  margin-top: 5px;
  font-weight: 500;

  ${media.mobile} {
    font-size: 13px;
  }
`;

export const FormActions = styled.div`
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  margin-top: 25px;

  ${media.mobile} {
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
  }
`;

export const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px;

  &::after {
    content: "";
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #007bff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  ${media.mobile} {
    padding: 40px;

    &::after {
      width: 40px;
      height: 40px;
    }
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: #666;

  h3 {
    margin-bottom: 15px;
    color: #333;
    font-size: 1.5rem;
    font-weight: 600;
  }

  p {
    font-size: 16px;
    line-height: 1.5;
    max-width: 400px;
    margin: 0 auto;
  }

  ${media.mobile} {
    padding: 60px 15px;

    h3 {
      font-size: 1.3rem;
    }

    p {
      font-size: 14px;
    }
  }
`;

export const UsernameModal = styled(Modal)``;

export const UsernameModalContent = styled(ModalContent)`
  max-width: 450px;

  ${media.mobile} {
    max-width: 100%;
  }
`;

export const ConfirmModal = styled(Modal)``;

export const ConfirmModalContent = styled(ModalContent)`
  max-width: 450px;
  text-align: center;

  ${media.mobile} {
    max-width: 100%;
  }
`;

export const ConfirmActions = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 25px;

  ${media.mobile} {
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
  }
`;

// Movie Details specific components
export const MovieDetailsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 50px;
  margin-top: 40px;

  ${media.wide} {
    grid-template-columns: 1fr 3fr;
    gap: 60px;
  }

  ${media.desktop} {
    gap: 40px;
  }

  ${media.tablet} {
    grid-template-columns: 1fr;
    gap: 30px;
    margin-top: 30px;
  }

  ${media.mobile} {
    gap: 20px;
    margin-top: 20px;
  }
`;

export const MovieDetailsPoster = styled(MoviePoster)`
  height: 400px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

  ${media.tablet} {
    height: 350px;
  }

  ${media.mobile} {
    height: 300px;
    border-radius: 15px;
  }
`;

export const MovieDetailsContent = styled.div`
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);

  ${media.tablet} {
    padding: 25px;
  }

  ${media.mobile} {
    padding: 20px;
    border-radius: 15px;
  }
`;

export const MovieDetailsTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #333;
  margin-bottom: 20px;
  line-height: 1.2;

  ${media.tablet} {
    font-size: 2rem;
    margin-bottom: 15px;
  }

  ${media.mobile} {
    font-size: 1.8rem;
    margin-bottom: 12px;
  }
`;

export const MovieDetailsInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;

  ${media.mobile} {
    grid-template-columns: 1fr;
    gap: 15px;
    margin-bottom: 20px;
  }
`;

export const MovieDetailsSection = styled.div`
  margin-bottom: 25px;

  h3 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 10px;
    border-bottom: 2px solid #007bff;
    padding-bottom: 5px;
  }

  p {
    color: #666;
    line-height: 1.6;
    margin-bottom: 8px;
  }

  ${media.mobile} {
    margin-bottom: 20px;

    h3 {
      font-size: 1.2rem;
    }
  }
`;

export const MovieDetailsActions = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 30px;

  ${media.mobile} {
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
  }
`;

// Responsive design components (keeping for backward compatibility)
export const ResponsiveContainer = styled(Container)``;
export const ResponsiveHeaderContent = styled(HeaderContent)``;
export const ResponsiveSearchContainer = styled(SearchContainer)``;
export const ResponsiveSearchInput = styled(SearchInput)``;
export const ResponsiveMoviesGrid = styled(MoviesGrid)``;
