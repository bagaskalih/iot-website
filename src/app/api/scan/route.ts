import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { setLatestUnregisteredUID } from "../scan/latest-unregistered/route";
import { getRegistrationState } from "../scan/latest-unregistered/route";
import { get } from "http";

export async function POST(req: Request) {
  const { card_uid } = await req.json();

  if (!card_uid) {
    return NextResponse.json({ error: "No UID" }, { status: 400 });
  }
  console.log(getRegistrationState());

  // If registration modal is open, do not log or process scan
  if (getRegistrationState()) {
    return NextResponse.json(
      {
        success: false,
        message: "Registration in progress, scan logging paused.",
      },
      { status: 200 }
    );
  }

  // Check if card is registered
  const card = await prisma.card.findUnique({ where: { uid: card_uid } });

  if (!card) {
    setLatestUnregisteredUID(card_uid);
    return NextResponse.json(
      {
        success: false,
        message: "Card scanned is not registered, please register it first.",
        card_uid,
      },
      { status: 200 }
    );
  }

  await prisma.scanLog.create({
    data: {
      cardUid: card_uid,
    },
  });

  return NextResponse.json({ success: true, card });
}
