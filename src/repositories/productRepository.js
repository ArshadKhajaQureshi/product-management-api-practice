const products = [];

/**
 * ProductRepository handles all data access for the Product entity.
 * This decouples the data persistence layer from the business logic.
 */
export const productRepository = {
  findAll: () => {
    return [...products];
  },

  findById: (id) => {
    return products.find(p => p.id === id);
  },

  create: (data) => {
    const product = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    products.push(product);
    return product;
  },

  update: (id, data) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...data };
    return products[index];
  },

  remove: (id) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return false;

    products.splice(index, 1);
    return true;
  },
};
