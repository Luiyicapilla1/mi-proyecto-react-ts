import type { Product } from "../interfaces/Product";
import { ProductCard } from "../components/ProductsCard";
import "./Products.css";

export function ProductsPage() {
  const products_list: Product[] = [
    {
      name: "Iphone 16",
      description: "iphone 16 con 8GB de RAM",
      stock: 15,
      price: 2000,
    },
    {
      name: "Google Pixel 10",
      description: "Google Pixel 10 con 12GB de RAM",
      stock: 50,
      price: 900,
    },
    {
      name: "Iphone 17",
      description: "iphone 17 con 16GB de RAM",
      stock: 20,
      price: 1000,
    },
    {
      name: "Samsung galaxy s24",
      description: "Samsung galaxy s24 con 8GB de RAM",
      stock: 5,
      price: 1500,
    },
  ];

  return products_list.map((product) => <ProductCard product={product} />);
}
