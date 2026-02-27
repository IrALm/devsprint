import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const sprint1 = await prisma.sprint.create({
    data: {
      name: 'Sprint 1',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-01-14'),
      tickets: {
        create: [
          {
            title: 'Setup project architecture',
            description: 'Initialize monorepo, configure TypeScript, Vite, Tailwind',
            type: 'feature',
            status: 'done',
            storyPoints: 3,
            order: 0,
          },
          {
            title: 'Implement authentication',
            description: 'JWT-based auth with refresh tokens',
            type: 'feature',
            status: 'in_progress',
            storyPoints: 5,
            order: 0,
          },
          {
            title: 'Fix login redirect bug',
            description: 'Users are redirected to 404 after login',
            type: 'bug',
            status: 'backlog',
            storyPoints: 2,
            order: 0,
          },
          {
            title: 'Refactor API service layer',
            description: 'Extract API calls into dedicated service files',
            type: 'refactor',
            status: 'backlog',
            storyPoints: 3,
            order: 1,
          },
        ],
      },
    },
  });

  const sprint2 = await prisma.sprint.create({
    data: {
      name: 'Sprint 2',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-01-28'),
      tickets: {
        create: [
          {
            title: 'Kanban board drag & drop',
            description: 'Implement smooth drag and drop between columns',
            type: 'feature',
            status: 'backlog',
            storyPoints: 8,
            order: 0,
          },
          {
            title: 'Burndown chart visualization',
            description: 'Real-time chart using Chart.js',
            type: 'feature',
            status: 'backlog',
            storyPoints: 5,
            order: 1,
          },
        ],
      },
    },
  });

  console.log(`✅ Created sprints: ${sprint1.name}, ${sprint2.name}`);
  console.log('🎉 Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
