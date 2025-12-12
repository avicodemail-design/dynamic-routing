import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Profile from "./components/Profile";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/profile/:id",
    element: <Profile />,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
