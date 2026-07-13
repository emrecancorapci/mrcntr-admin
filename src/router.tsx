import { createBrowserRouter } from "react-router";
import MainLayout from "@/layouts/main-layout";
import Home from "@/pages/home";
import ViewTags from "./pages/tags/view-tags";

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
    ],
  },
]);

export default router;
