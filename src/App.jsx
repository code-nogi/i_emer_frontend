/*TODOS:
1. 
2. 
3. 
4. 
5. 

FURTHER OPTIONS:
1. Custom reports
2. Infogroups
3. LAST LOGIN IN USERMODEL
*/

/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
//From Dependencies
import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import { Toaster, toast } from "react-hot-toast";
import {
  QueryClient,
  QueryClientProvider,
  MutationCache,
} from "@tanstack/react-query";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
//From UI
import AppLayout from "./AppLayout";
import ErrorElement from "./pages/ErrorElement";
import Dashboard from "./pages/Dashboard";
import Read from "./pages/Read";
import ReadSearch from "./pages/ReadSearch";
import ReadDetailedInfo from "./pages/ReadDetailedInfo";
import Create from "./pages/Create";
import CreateInfo from "./pages/CreateInfo";
import CreateRecruit from "./pages/CreateRecruit";
import CreateVote from "./pages/CreateVote";
import Export from "./pages/Export";
import ExportSingleInfo from "./pages/ExportSingleInfo";
import Settings from "./pages/Settings";
import OwnSettings from "./pages/OwnSettings";
import CreateUser from "./pages/CreateUser";

/* ----------------------------- */
/* QUERY                         */
/* ----------------------------- */
// Minden mutation hibáját itt, egy helyen jelenítjük meg toast-ként - az
// egyes useMutation hookoknak emiatt nem kell saját onError-t definiálniuk
// csak a toast.error(error.message) kiváltásához; ha egy mutationnek ezen
// felül is kell valamit csinálnia hiba esetén, azt a saját onError-jában
// megteheti - mindkét szintű onError lefut, nem zárják ki egymást.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
  mutationCache: new MutationCache({
    onError: (error) => toast.error(error.message),
  }),
});

/* ----------------------------- */
/* ROUTES                        */
/* ----------------------------- */
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
        errorElement: <ErrorElement />,
      },
      {
        path: "/read",
        element: <Read />,
        errorElement: <ErrorElement />,
        children: [
          {
            index: true,
            element: <Navigate to="search" replace />,
          },
          {
            path: "/read/search",
            element: <ReadSearch isClosed={false} />,
            errorElement: <ErrorElement />,
          },
          {
            path: "/read/search/closed",
            element: <ReadSearch isClosed={true} />,
            errorElement: <ErrorElement />,
          },
          {
            path: "/read/:id",
            element: <ReadDetailedInfo />,
            errorElement: <ErrorElement />,
          },
        ],
      },
      {
        path: "/create",
        element: <Create />,
        errorElement: <ErrorElement />,
        children: [
          {
            index: true,
            element: <Navigate to="info" replace />,
          },
          {
            path: "info",
            element: <CreateInfo />,
            errorElement: <ErrorElement />,
          },
          {
            path: "recruitment",
            element: <CreateRecruit />,
            errorElement: <ErrorElement />,
          },
          {
            path: "vote",
            element: <CreateVote />,
            errorElement: <ErrorElement />,
          },
        ],
      },
      {
        path: "/export",
        element: <Export />,
        errorElement: <ErrorElement />,
      },
      {
        path: "/export/:id",
        element: <ExportSingleInfo />,
        errorElement: <ErrorElement />,
      },
      {
        path: "/settings",
        element: <Settings />,
        errorElement: <ErrorElement />,
        children: [
          {
            index: true,
            element: <Navigate to="own" replace />,
          },
          {
            path: "own",
            element: <OwnSettings />,
            errorElement: <ErrorElement />,
          },
          {
            path: "createuser",
            element: <CreateUser />,
            errorElement: <ErrorElement />,
          },
        ],
      },
      {
        path: "*",
        element: <ErrorElement message="Nem létező hivatkozás!" />,
      },
    ],
  },
], {
  // A Vite base-ből (pl. /i_emer/) származó router-prefix; dev-ben "/".
  basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/",
});

/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}></RouterProvider>
      <TanStackDevtools
        initialIsOpen={false}
        plugins={[
          {
            name: "TanStack Query",
            render: <ReactQueryDevtoolsPanel />,
          },
        ]}
      />
      <Toaster
        position="bottom-right"
        gutter={12}
        toastOptions={{
          style: {
            fontSize: "0.9rem",
            maxWidth: "500px",
            padding: "0.8rem 1.2rem",
            borderRadius: "0.5rem",
            background: "var(--color-light)",
            color: "var(--color-dark)",
            boxShadow: "0 0 0.8rem var(--color-dark)",
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: "var(--color-green)",
              secondary: "var(--color-light)",
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: "var(--color-deep-red)",
              secondary: "var(--color-light)",
            },
          },
        }}
      />
    </QueryClientProvider>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default App;
