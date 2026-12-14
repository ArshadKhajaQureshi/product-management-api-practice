import { productRepository } from "../repositories/productRepository.js";

export const findAll = (filters = {}) => {
  let products = productRepository.findAll();

  if (filters.category) {
    products = products.filter((p) => p.category === filters.category);
  }
  if (filters.status) {
    products = products.filter((p) => p.status === filters.status);
  }
  if (filters.minPrice !== undefined) {
    products = products.filter((p) => p.price >= filters.minPrice);
  }
  if (filters.maxPrice !== undefined) {
    products = products.filter((p) => p.price <= filters.maxPrice);
  }
  if (filters.inStock !== undefined) {
    products = products.filter((p) =>
      filters.inStock ? p.stock > 0 : p.stock === 0,
    );
  }
  if (filters.search) {
    const search = filters.search.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search),
    );
  }

  return products;
};

export const findById = (id) => productRepository.findById(id);

export const create = (data) => productRepository.create(data);

export const update = (id, data) => productRepository.update(id, data);

export const remove = (id) => productRepository.remove(id);
