import { Product, ProductResponse } from "../types/product";

const API_BASE_URL = "https://dummyjson.com";

export const fetchProducts = async (
  limit = 30,
  skip = 0,
): Promise<ProductResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/products?limit=${limit}&skip=${skip}`,
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const fetchCategories = async (): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/products/category-list`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const fetchProductsByCategory = async (
  category: string,
  limit = 30,
  skip = 0,
): Promise<ProductResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`,
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const searchProducts = async (
  query: string,
  limit = 30,
  skip = 0,
): Promise<ProductResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/products/search?q=${query}&limit=${limit}&skip=${skip}`,
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const fetchProductById = async (
  id: number | string,
): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};
