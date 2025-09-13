// Simple accessible button

// Nav + top contact bar

// Layout that places navbar over hero when appropriate

// Home Page

// About Page

// Programs / Projects page

// Donate page with a simple donation form (placeholder for gateway integration)

// Root App with routes
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, About, Programs, Donate, Layout } from "./pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/programs",
        element: <Programs />,
      },
      {
        path: "/donate",
        element: <Donate />,
      },
    ],
  },
]);

export default router;
