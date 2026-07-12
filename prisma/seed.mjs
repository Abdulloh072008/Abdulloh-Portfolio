// Placeholder seed data — the owner replaces this copy later (TZ §15).
// Three projects, one per Status enum value, so the status→colour mapping
// (FINISHED→mint · IN_PROGRESS→indigo · HALF_DONE→amber, §6.2) is exercisable.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const projects = [
  {
    title: "Placeholder Project One",
    description: "Short card description — replace me.",
    longDesc: "Longer modal description for the first placeholder project. Replace with real copy.",
    status: "FINISHED",
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/example/one",
    order: 1,
  },
  {
    title: "Placeholder Project Two",
    description: "Short card description — replace me.",
    longDesc: "Longer modal description for the second placeholder project. Replace with real copy.",
    status: "IN_PROGRESS",
    techStack: ["Prisma", "PostgreSQL", "Zod"],
    liveUrl: null,
    repoUrl: "https://github.com/example/two",
    order: 2,
  },
  {
    title: "Placeholder Project Three",
    description: "Short card description — replace me.",
    longDesc: "Longer modal description for the third placeholder project. Replace with real copy.",
    status: "HALF_DONE",
    techStack: ["Three.js", "Framer Motion"],
    liveUrl: null,
    repoUrl: null,
    order: 3,
  },
];

async function main() {
  // Idempotent: clear then insert, so re-running seed doesn't duplicate rows.
  await prisma.project.deleteMany();
  for (const data of projects) {
    await prisma.project.create({ data });
  }
  const count = await prisma.project.count();
  console.log(`Seeded ${count} projects.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
