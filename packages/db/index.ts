import { PrismaClient } from './prisma/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from "@prisma/config";


const adapter = new PrismaPg({ 
  connectionString: env("DATABASE_URL")
});

// Extend the global object to include the PrismaClient instance
declare global {
  var prisma: PrismaClient | undefined;
}

export const prisma = globalThis.prisma || new PrismaClient({ adapter });
// Ensure the PrismaClient instance is not recreated in development
if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;

export default prisma;