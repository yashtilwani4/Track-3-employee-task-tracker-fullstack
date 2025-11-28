import express from 'express';
import { login, register } from '../controllers/auth.controller.js';
import { validate, schemas } from '../middleware/validation.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', validate(schemas.login), login);
router.post('/register', authenticate, authorize('admin'), validate(schemas.createEmployee), register);

export default router;
