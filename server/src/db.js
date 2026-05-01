import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

// Attach to global for use in other modules
export const attachPrisma = (app) => {
  app.locals.prisma = prisma;
};
