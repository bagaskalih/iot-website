import { PrismaClient } from "../../generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  const { name, email, cardNumber } = await request.json();
  if (!name || !email || !cardNumber) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }
  try {
    // Create RFID card first
    const rfidCard = await prisma.rFIDCard.create({
      data: { cardNumber },
    });
    // Create employee and link RFID card
    const employee = await prisma.employee.create({
      data: {
        name,
        email,
        rfidCardId: rfidCard.id,
      },
      include: { rfidCard: true },
    });
    return NextResponse.json(employee);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const employees = await prisma.employee.findMany({
      include: { rfidCard: true },
    });
    return NextResponse.json(employees);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const { id, name, email, cardNumber } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Missing employee id" }, { status: 400 });
  }
  try {
    let rfidCardId;
    if (cardNumber) {
      const rfidCard = await prisma.rFIDCard.upsert({
        where: { cardNumber },
        update: {},
        create: { cardNumber },
      });
      rfidCardId = rfidCard.id;
    }
    const employee = await prisma.employee.update({
      where: { id },
      data: {
        name,
        email,
        ...(rfidCardId ? { rfidCardId } : {}),
      },
      include: { rfidCard: true },
    });
    return NextResponse.json(employee);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Missing employee id" }, { status: 400 });
  }
  try {
    await prisma.employee.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
