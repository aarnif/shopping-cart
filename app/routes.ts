import type { RouteConfig } from "@react-router/dev/routes";
import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("artworks", "routes/artworks.tsx"),
  route("artworks/:id", "routes/artwork.tsx"),
  route("cart", "routes/cart.tsx"),
] satisfies RouteConfig;
