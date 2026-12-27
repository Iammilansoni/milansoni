import { PendingPage } from "./components/pending-page";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPendingMs: 220,
    defaultPendingMinMs: 160,
    defaultPendingComponent: PendingPage,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
