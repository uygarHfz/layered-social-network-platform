import { useContext } from "react";
import { PostContext } from "../context/PostContext";

export const usePosts = () => {
  const context = useContext(PostContext);

  if (!context) {
    throw new Error(
      "usePosts hook'u sadece PostProvider içinde çalışabilir. App.tsx'i kontrol et.",
    );
  }

  return context;
};
