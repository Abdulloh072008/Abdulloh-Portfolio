import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isOwner } from "@/lib/auth";
import { projectSchema } from "@/lib/validations/project";

// GET /api/projects — public: the read-only grid source (§9).
export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(projects);
}

// POST /api/projects — owner only. Auth is checked BEFORE parsing so a
// logged-out request gets 401, never 400 (§9 non-negotiable).
export async function POST(req: NextRequest) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const { liveUrl, repoUrl, ...rest } = parsed.data;
  const created = await prisma.project.create({
    data: { ...rest, liveUrl: liveUrl || null, repoUrl: repoUrl || null },
  });
  return NextResponse.json(created, { status: 201 });
}
