import express from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/task.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validation.js';

const router = express.Router();

router.get('/', authenticate, getAllTasks);
router.get('/:id', authenticate, getTaskById);
router.post('/', authenticate, authorize('admin'), validate(schemas.createTask), createTask);
router.put('/:id', authenticate, validate(schemas.updateTask), updateTask);
router.delete('/:id', authenticate, authorize('admin'), deleteTask);

export default router;
