import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.employee.deleteMany();

  // Hash passwords
  const hashedAdminPass = await bcrypt.hash('admin123', 10);
  const hashedUserPass = await bcrypt.hash('john123', 10);
  const hashedJanePass = await bcrypt.hash('jane123', 10);
  const hashedBobPass = await bcrypt.hash('bob123', 10);
  const hashedAlicePass = await bcrypt.hash('alice123', 10);

  // Create employees
  const admin = await prisma.employee.create({
    data: {
      name: 'Admin User',
      role: 'System Administrator',
      email: 'admin@company.com',
      password: hashedAdminPass,
      userRole: 'admin',
    },
  });

  const john = await prisma.employee.create({
    data: {
      name: 'John Doe',
      role: 'Frontend Developer',
      email: 'john@company.com',
      password: hashedUserPass,
      userRole: 'user',
    },
  });

  const jane = await prisma.employee.create({
    data: {
      name: 'Jane Smith',
      role: 'Backend Developer',
      email: 'jane@company.com',
      password: hashedJanePass,
      userRole: 'user',
    },
  });

  const bob = await prisma.employee.create({
    data: {
      name: 'Bob Johnson',
      role: 'UI/UX Designer',
      email: 'bob@company.com',
      password: hashedBobPass,
      userRole: 'user',
    },
  });

  const alice = await prisma.employee.create({
    data: {
      name: 'Alice Williams',
      role: 'DevOps Engineer',
      email: 'alice@company.com',
      password: hashedAlicePass,
      userRole: 'user',
    },
  });

  console.log('✅ Created employees');

  // Create tasks
  const tasks = [
    // John's tasks
    {
      title: 'Implement user authentication UI',
      description: 'Create login and registration forms with validation',
      status: 'Completed',
      employeeId: john.id,
    },
    {
      title: 'Build dashboard components',
      description: 'Design and implement dashboard with charts and statistics',
      status: 'InProgress',
      employeeId: john.id,
    },
    {
      title: 'Optimize React performance',
      description: 'Implement code splitting and lazy loading',
      status: 'Pending',
      employeeId: john.id,
    },
    // Jane's tasks
    {
      title: 'Design REST API endpoints',
      description: 'Create RESTful API structure for all resources',
      status: 'Completed',
      employeeId: jane.id,
    },
    {
      title: 'Implement JWT authentication',
      description: 'Add JWT token generation and validation middleware',
      status: 'Completed',
      employeeId: jane.id,
    },
    {
      title: 'Write API documentation',
      description: 'Document all endpoints with request/response examples',
      status: 'InProgress',
      employeeId: jane.id,
    },
    {
      title: 'Add database indexes',
      description: 'Optimize database queries with proper indexing',
      status: 'Pending',
      employeeId: jane.id,
    },
    // Bob's tasks
    {
      title: 'Create design system',
      description: 'Establish color palette, typography, and component styles',
      status: 'Completed',
      employeeId: bob.id,
    },
    {
      title: 'Design mobile layouts',
      description: 'Create responsive designs for mobile devices',
      status: 'InProgress',
      employeeId: bob.id,
    },
    {
      title: 'User testing session',
      description: 'Conduct usability testing with 5 users',
      status: 'Pending',
      employeeId: bob.id,
    },
    // Alice's tasks
    {
      title: 'Setup Docker containers',
      description: 'Create Dockerfile and docker-compose configuration',
      status: 'Completed',
      employeeId: alice.id,
    },
    {
      title: 'Configure CI/CD pipeline',
      description: 'Setup automated testing and deployment',
      status: 'InProgress',
      employeeId: alice.id,
    },
    {
      title: 'Monitor application performance',
      description: 'Setup logging and monitoring tools',
      status: 'InProgress',
      employeeId: alice.id,
    },
    {
      title: 'Database backup strategy',
      description: 'Implement automated database backups',
      status: 'Pending',
      employeeId: alice.id,
    },
    // Admin's task
    {
      title: 'Review project progress',
      description: 'Weekly review of all team tasks and blockers',
      status: 'InProgress',
      employeeId: admin.id,
    },
  ];

  for (const task of tasks) {
    await prisma.task.create({ data: task });
  }

  console.log('✅ Created tasks');
  console.log('🎉 Seeding completed successfully!');
  console.log('\n📝 Default login credentials:');
  console.log('Admin: admin@company.com / admin123');
  console.log('User: john@company.com / john123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
