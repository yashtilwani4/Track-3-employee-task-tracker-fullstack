import Joi from 'joi';

export const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        error: 'Validation error',
        details: error.details.map((d) => d.message),
      });
    }
    next();
  };
};

// Validation schemas
export const schemas = {
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  createEmployee: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    role: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    userRole: Joi.string().valid('admin', 'user').default('user'),
  }),

  updateEmployee: Joi.object({
    name: Joi.string().min(2).max(100),
    role: Joi.string().min(2).max(100),
    email: Joi.string().email(),
    password: Joi.string().min(6),
    userRole: Joi.string().valid('admin', 'user'),
  }).min(1),

  createTask: Joi.object({
    title: Joi.string().min(3).max(200).required(),
    description: Joi.string().max(1000).allow('', null),
    status: Joi.string().valid('Pending', 'InProgress', 'Completed').default('Pending'),
    employeeId: Joi.number().integer().positive().required(),
  }),

  updateTask: Joi.object({
    title: Joi.string().min(3).max(200),
    description: Joi.string().max(1000).allow('', null),
    status: Joi.string().valid('Pending', 'InProgress', 'Completed'),
    employeeId: Joi.number().integer().positive(),
  }).min(1),
};
