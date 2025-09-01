export const formatMovieTitle = (title: string): string => {
  return title
    .replace(/[^a-zA-Z\s]/g, "") // Remove non-English letters and symbols
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
    .trim();
};

export const validateYear = (year: string): boolean => {
  if (!year || year.trim() === '') {
    return false;
  }
  
  const yearNum = parseInt(year);
  if (isNaN(yearNum)) {
    return false;
  }
  
  return yearNum >= 1888 && yearNum <= new Date().getFullYear() + 1;
};
