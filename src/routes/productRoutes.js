import express from 'express';
import { body } from 'express-validator';
import * as productController from '../controllers/productController.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const productValidation = [
  body('name').isString().notEmpty().withMessage('Name is required'),
  body('sku').isString().notEmpty().withMessage('SKU is required'),
  body('description').optional().isString(),
  body('category').isString().notEmpty().withMessage('Category is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ min: 0 }).withMessage('Stock cannot be negative'),
  body('status').isIn(['active', 'inactive', 'archived']).withMessage('Invalid status'),
];

router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);
router.post('/', productValidation, validate, productController.createProduct);
router.put('/:id', productValidation, validate, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

export default router;
