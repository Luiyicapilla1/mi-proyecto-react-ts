import type { Product } from "../interfaces/Product";
import "./ProductsCard.css";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product_card">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>{product.stock}</p>
      <p>{product.price}</p>
    </article>
  );
}
