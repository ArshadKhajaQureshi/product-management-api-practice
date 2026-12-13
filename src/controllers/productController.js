import { productRepository } from "../repositories/productRepository.js";
import { sendResponse } from "../utils/response.js";

/**
 * Get all products
 * @param {import("express").Request} req - Express request object
 * @param {import("express").Response} res - Express response object
 * @param {import("express").NextFunction} next - Express next middleware function
 * @returns {Promise<void>} Returns 200 with array of products
 */
export const getProducts = async (req, res, next) => {
  const products = productRepository.findAll();
  return sendResponse(res, 200, products);
};

/**
 * Get a single product by ID
 * @param {import("express").Request} req - Express request object
 * @param {import("express").Response} res - Express response object
 * @param {import("express").NextFunction} next - Express next middleware function
 * @returns {Promise<void>} Returns 200 with product, or 404 if not found
 */
export const getProduct = async (req, res, next) => {
  const product = productRepository.findById(req.params.id);
  if (!product) {
    return sendResponse(res, 404, null, "Product not found");
  }
  return sendResponse(res, 200, product);
};

/**
 * Create a new product
 * @param {import("express").Request} req - Express request object
 * @param {import("express").Response} res - Express response object
 * @param {import("express").NextFunction} next - Express next middleware function
 * @returns {Promise<void>} Returns 201 with created product
 */
export const createProduct = async (req, res, next) => {
  const product = productRepository.create(req.body);
  return sendResponse(res, 201, product);
};

/**
 * Update a product by ID
 * @param {import("express").Request} req - Express request object
 * @param {import("express").Response} res - Express response object
 * @param {import("express").NextFunction} next - Express next middleware function
 * @returns {Promise<void>} Returns 200 with updated product, or 404 if not found
 */
export const updateProduct = async (req, res, next) => {
  const updatedProduct = productRepository.update(req.params.id, req.body);
  if (!updatedProduct) {
    return sendResponse(res, 404, null, "Product not found");
  }
  return sendResponse(res, 200, updatedProduct);
};

/**
 * Delete a product by ID
 * @param {import("express").Request} req - Express request object
 * @param {import("express").Response} res - Express response object
 * @param {import("express").NextFunction} next - Express next middleware function
 * @returns {Promise<void>} Returns 200 with success message, or 404 if not found
 */
export const deleteProduct = async (req, res, next) => {
  const success = productRepository.remove(req.params.id);
  if (!success) {
    return sendResponse(res, 404, null, "Product not found");
  }
  return sendResponse(res, 200, { message: "Product deleted successfully" });
};
