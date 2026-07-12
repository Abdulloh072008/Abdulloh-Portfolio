import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isOwner } from "@/lib/auth";
import { updateProjectSchema } from "@/lib/validations/project";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/projects/[id] — public: full record for the deep-linkable page (§5.1).
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id: Number(id) } });
  if (!project) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  return NextResponse.json(project);
}

// PUT /api/projects/[id] — owner only. Auth before parsing.
export async function PUT(req: NextRequest, { params }: Ctx) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = updateProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const { liveUrl, repoUrl, ...rest } = parsed.data;
  const data = {
    ...rest,
    ...(liveUrl !== undefined ? { liveUrl: liveUrl || null } : {}),
    ...(repoUrl !== undefined ? { repoUrl: repoUrl || null } : {}),
  };
  try {
    const updated = await prisma.project.update({
      where: { id: Number(id) },
      data,
    });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
}

// DELETE /api/projects/[id] — owner only. Auth checked before touching the DB.
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    await prisma.project.delete({ where: { id: Number(id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
}
