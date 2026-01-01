import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { owner } = await req.json();
  const id = (await params).id;
  let card;
  if (!isNaN(Number(id))) {
    card = await prisma.card.update({
      where: { id: Number(id) },
      data: { owner },
    });
  } else if (id) {
    card = await prisma.card.update({
      where: { uid: id },
      data: { owner },
    });
  } else {
    return NextResponse.json(
      { error: "No id or uid provided" },
      { status: 400 }
    );
  }
  return NextResponse.json(card);
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  await prisma.card.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
