import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const employee = await prisma.employee.findUnique({
      where: { email },
    });

    if (!employee) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, employee.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: employee.id, email: employee.email, role: employee.userRole },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.userRole,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    const { name, role, email, password, userRole } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = await prisma.employee.create({
      data: {
        name,
        role,
        email,
        password: hashedPassword,
        userRole: userRole || 'user',
      },
      select: {
        id: true,
        name: true,
        role: true,
        email: true,
        userRole: true,
        createdAt: true,
      },
    });

    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};
