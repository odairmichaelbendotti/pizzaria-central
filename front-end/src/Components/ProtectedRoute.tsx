import { useNavigate, useLocation } from "react-router-dom";
import type { ApiResponse } from "../types/api-response";
import { useEffect, type ReactNode } from "react";

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const authentication = async () => {
      const response = await fetch(`http://localhost:5000/auth`, {
        credentials: "include",
      });
      const data: ApiResponse = await response.json();

      // console.log(data);

      if (data.status && (location.pathname === "/signin" || location.pathname === "/signup")) {
        navigate("/");
        return;
      }
    };
    authentication();
  }, [navigate, location.pathname]);

  return <>{children}</>;
};

export default ProtectedRoute;
