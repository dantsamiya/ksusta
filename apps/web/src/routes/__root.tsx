import type { QueryClient } from "@tanstack/react-query";

import Loader from "@/components/loader";
import { Toaster } from "@/components/ui/sonner";
import type { orpc } from "@/utils/orpc";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import Header from "../components/header";
import appCss from "../index.css?url";
import { Footer } from "@/components/footer";
export interface RouterAppContext {
  orpc: typeof orpc;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "My App",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  component: RootDocument,
});

function RootDocument() {
  const isFetching = useRouterState({ select: (s) => s.isLoading });

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="h-svh">
          <Header />
          {isFetching ? <Loader /> : <Outlet />}
        </div>
        <Footer />
        <Toaster richColors />
        <Scripts />
      </body>
    </html>
  );
}
