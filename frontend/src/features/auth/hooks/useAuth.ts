import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error(
      "[AuthContext]: useAuth must be used within an AuthProvider" +
        ". Please ensure that your component is wrapped with an AuthProvider.",
    );
  }
  return context;
};
