import type { ProductsData } from "src/types/product";

// services/productsService.ts
export const getProducts = async (): Promise<ProductsData> => {
  const res = await fetch('/api/products');

  if (!res.ok) {
    throw new Error('Error al obtener productos');
  }

  return res.json();
};
