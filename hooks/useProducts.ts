import { useQuery } from "@tanstack/react-query";
import {
    fetchCategories,
    fetchProductById,
    fetchProducts,
    fetchProductsByCategory,
    searchProducts,
} from "../api/products";

export function useProducts(limit = 30, skip = 0) {
  return useQuery({
    queryKey: ["products", limit, skip],
    queryFn: () => fetchProducts(limit, skip),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => fetchCategories(),
  });
}

export function useProductsByCategory(category: string, limit = 30, skip = 0) {
  return useQuery({
    queryKey: ["products", "category", category, limit, skip],
    queryFn: () => fetchProductsByCategory(category, limit, skip),
    enabled: !!category,
  });
}

export function useSearchProducts(query: string, limit = 30, skip = 0) {
  return useQuery({
    queryKey: ["products", "search", query, limit, skip],
    queryFn: () => searchProducts(query, limit, skip),
    enabled: !!query,
  });
}

export function useProduct(id: number | string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });
}
