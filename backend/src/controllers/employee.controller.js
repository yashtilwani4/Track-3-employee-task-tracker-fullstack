import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await prisma.employee.findMany({
      select: {
        id: true,
        name: true,
        role: true,
        email: true,
        userRole: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: { tasks: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    res.json(employees);
  } catch (error) {
    next(error);
  }
};

export const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employee = await prisma.employee.findUnique({
      where: { id: parseInt(id) },
      select: {
        id: true,
        name: true,
        role: true,
        email: true,
        userRole: true,
        createdAt: true,
        updatedAt: true,
        tasks: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    next(error);
  }
};

export const createEmployee = async (req, res, next) => {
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
        updatedAt: true,
      },
    });

    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, role, email, password, userRole } = req.body;

    const updateData = { name, role, email, userRole };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const employee = await prisma.employee.update({
      where: { id: parseInt(id) },
      data: updateData,
      select: {
        id: true,
        name: true,
        role: true,
        email: true,
        userRole: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.json(employee);
  } catch (error) {
    next(error);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.employee.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
};
