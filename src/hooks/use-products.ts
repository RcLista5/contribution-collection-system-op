import useSWR from 'swr';

import { getProducts } from 'src/services/productos';

export const useProducts = () => {
  const { data, error, isLoading, isValidating } = useSWR('products', getProducts, {
    revalidateOnFocus: true,
  });

  return {
    products: data,
    isLoading,
    error,
    isValidating,
  };
};