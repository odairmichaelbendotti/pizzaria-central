import { createBrowserRouter } from "react-router-dom";
import { Login } from "./Pages/Singin";
import { Home } from "./Pages/Home";
import SignUp from "./Pages/Signup";
import ProtectedRoute from "./Components/ProtectedRoute";
import LayoutMenu from "./Components/LayoutMenu";

export const routes = createBrowserRouter([
  {
    // Rotas sem menu
    children: [
      {
        path: "/signin",
        element: (
          <ProtectedRoute>
            <Login />
          </ProtectedRoute>
        ),
      },
      {
        path: "/signup",
        element: (
          <ProtectedRoute>
            <SignUp />
          </ProtectedRoute>
        ),
      },
    ],
  },
  // Rotas com menu
  {
    element: <LayoutMenu />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },

  // Aqui teremos um menu padrão
]);
