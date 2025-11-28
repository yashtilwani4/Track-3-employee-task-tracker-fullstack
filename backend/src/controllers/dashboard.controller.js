import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req, res, next) => {
  try {
    const [totalTasks, totalEmployees, tasksByStatus] = await Promise.all([
      prisma.task.count(),
      prisma.employee.count(),
      prisma.task.groupBy({
        by: ['status'],
        _count: true,
      }),
    ]);

    const pendingTasks = tasksByStatus.find((s) => s.status === 'Pending')?._count || 0;
    const inProgressTasks = tasksByStatus.find((s) => s.status === 'InProgress')?._count || 0;
    const completedTasks = tasksByStatus.find((s) => s.status === 'Completed')?._count || 0;

    const completionPercentage = totalTasks > 0 
      ? ((completedTasks / totalTasks) * 100).toFixed(2) 
      : 0;

    res.json({
      totalTasks,
      pendingTasks,
      inProgressTasks,
      completedTasks,
      completionPercentage: parseFloat(completionPercentage),
      totalEmployees,
      tasksByStatus: {
        Pending: pendingTasks,
        InProgress: inProgressTasks,
        Completed: completedTasks,
      },
    });
  } catch (error) {
    next(error);
  }
};
