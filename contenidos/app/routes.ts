import type { RouteConfig } from "@react-router/dev/routes";

export default [
  {
    path: "/",
    file: "routes/home.tsx",
  },
  {
    path: "/contenidos",
    file: "routes/contenidos.tsx",
  },
  {
    path: "/contenidos/:id",
    file: "routes/contenido-id.tsx",
  },
  {
    path: "/categorias",
    file: "routes/categorias.tsx",
  },
  {
    path: "/categorias/:id",
    file: "routes/categoria-id.tsx",
  },
  {
    path: "/plantillas",
    file: "routes/plantillas.tsx",
  },
  {
    path: "/plantillas/:id",
    file: "routes/plantilla-id.tsx",
  },
] satisfies RouteConfig;
