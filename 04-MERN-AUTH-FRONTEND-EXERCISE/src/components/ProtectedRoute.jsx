
import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { status, sessionExpired } = useAuth();

  if (status === "loading") {
    return <p>Checking authentication...</p>;
  }

  if (status === "guest") {
    return (
      <Navigate
        to="/login"
        replace
        state={
          sessionExpired
            ? { message: "Session expired. Please log in again." }
            : null
        }
      />
    );
  }

  return children;
}

export default ProtectedRoute;

