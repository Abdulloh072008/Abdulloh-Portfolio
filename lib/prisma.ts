import { PrismaClient } from "@prisma/client";

// Singleton — Next.js dev hot-reload would otherwise spawn a new client per
// reload and exhaust Neon's connection pool. TZ §5 (lib/prisma.ts).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
