import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { uid, owner } = await req.json();

  if (!uid) {
    return NextResponse.json({ error: "UID required" }, { status: 400 });
  }

  const card = await prisma.card.create({
    data: { uid, owner },
  });

  return NextResponse.json(card);
}

export async function GET() {
  const cards = await prisma.card.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(cards);
}
