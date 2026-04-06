import { createBrowserRouter, Navigate, redirect } from "react-router-dom";

const authLoader = async () => {
  const token = localStorage.getItem("@App:token");
  if (!token) {
    return redirect("/login");
  }
  return null;
};

const loginLoader = () => {
  const token = localStorage.getItem("@App:token");
  if (token) return redirect("/"); // Se já tem token, manda pra home
  return null;
};

export const router = createBrowserRouter([
  {
    path: "login",
    loader: loginLoader,
    lazy: async () => ({ Component: (await import("../pages/Login")).default }),
  },

  {
    path: "/",
    loader: authLoader,
    lazy: async () => ({
      Component: (await import("../components/layout/Layout")).default,
    }),
    children: [
      {
        index: true, //define como tela principal deste nível
        // element: <Home />,      //definição padrão para determinar o componente que representa está rota.
        //lazy loading do componente, so importa ele caso sejá requerido.
        lazy: async () => ({
          Component: (await import("../pages/Home")).default,
        }),
      },
      {
        path: "patrimony",
        lazy: async () => ({
          Component: (await import("../pages/Patrimony")).default,
        }),
      },
      {
        path: "provents",
        lazy: async () => ({
          Component: (await import("../pages/Provents")).default,
        }),
      },
      {
        path: "releases",
        lazy: async () => ({
          Component: (await import("../pages/Releases")).default,
        }),
      },
      {
        path: "not-found",
        lazy: async () => ({
          Component: (await import("../pages/NotFound")).default,
        }),
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/not-found" replace />,
  },
]);
