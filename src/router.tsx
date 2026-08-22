import { createBrowserRouter } from "react-router";
import MainLayout from "@/layouts/main-layout";
import Home from "@/pages/home";
import Login from "./pages/login";
import EditTagPage from "./pages/tags/edit-tag-page";
import ViewTag from "./pages/tags/view-tag";
import ViewTags from "./pages/tags/view-tags";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "tags",
        element: <ViewTags />,
      },
      {
        path: "tags/:id",
        element: <ViewTag />,
      },
      {
        path: "tags/:id/edit",
        element: <EditTagPage />,
      },
    ],
  },
]);

export default router;
