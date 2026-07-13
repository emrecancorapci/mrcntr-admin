import { createBrowserRouter } from "react-router";
import MainLayout from "@/layouts/main-layout";
import Home from "@/pages/home";
import ViewTags from "./pages/tags/view-tags";
import AddTag from "./pages/tags/add-tag";

const router = createBrowserRouter([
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
        path: "tags/add",
        element: <AddTag />,
      },
    ],
  },
]);

export default router;
