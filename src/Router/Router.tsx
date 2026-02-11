import { Routes, Route } from "react-router-dom";
import App from "../App";
import { ProductsPage } from "../pages/Products";

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/products" element={<ProductsPage />} />
    </Routes>
  );
}
