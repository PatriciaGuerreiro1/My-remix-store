import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/HomePage.jsx"),
  route("products/:id", "routes/ProductDetailPage.jsx"),
  route("cart", "routes/CartPage.jsx"),
] satisfies RouteConfig;
