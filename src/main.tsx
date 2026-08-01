import "./index.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import router from "./router.tsx";
import { AuthProvider } from "./stores/auth.tsx";

const root = document.getElementById("root");
const queryClient = new QueryClient();

if (!root) {
  throw new Error("Root not found");
}

createRoot(root).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </QueryClientProvider>,
);
