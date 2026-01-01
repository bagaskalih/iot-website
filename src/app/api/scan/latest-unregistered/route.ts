import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// Returns the latest unregistered scan UID (for demo, this is a placeholder)

let latestUnregisteredUID: string | null = null;
let registrationOpen = false;

export function setRegistrationState(open: boolean) {
  registrationOpen = open;
}
export function getRegistrationState() {
  return registrationOpen;
}

export async function GET() {
  return NextResponse.json({ uid: latestUnregisteredUID });
}

export async function POST(req: Request) {
  const { registrationOpen } = await req.json();
  setRegistrationState(registrationOpen);
  console.log("Registration state set to:", registrationOpen);
  return NextResponse.json({ success: true });
}

// Helper to set the latest unregistered UID (to be called from scan API)
export function setLatestUnregisteredUID(uid: string) {
  latestUnregisteredUID = uid;
  setTimeout(() => {
    if (latestUnregisteredUID === uid) latestUnregisteredUID = null;
  }, 10000); // Clear after 10s
}
