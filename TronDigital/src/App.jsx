import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./pages/Layout";
import Homepage from "./pages/Homepage";
import TronVolt from "./pages/TronVolt";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import Blog1 from "./pages/Blog1";
import Blog2 from "./pages/Blog2";
import Blog3 from "./pages/Blog3";
import ErrorPage from "./pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "tron-volt",
        element: <TronVolt />,
      },
      {
        path: "/insights",
        element: <Insights />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/insights/blog-1",
        element: <Blog1 />,
      },
      {
        path: "/insights/blog-2",
        element: <Blog2 />,
      },
      {
        path: "/insights/blog-3",
        element: <Blog3 />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
