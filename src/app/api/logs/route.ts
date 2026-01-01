import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const logs = await prisma.scanLog.findMany({
    include: { card: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(logs);
}
