import express from 'express';
import {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '../controllers/employee.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validation.js';

const router = express.Router();

router.get('/', authenticate, getAllEmployees);
router.get('/:id', authenticate, getEmployeeById);
router.post('/', authenticate, authorize('admin'), validate(schemas.createEmployee), createEmployee);
router.put('/:id', authenticate, authorize('admin'), validate(schemas.updateEmployee), updateEmployee);
router.delete('/:id', authenticate, authorize('admin'), deleteEmployee);

export default router;
