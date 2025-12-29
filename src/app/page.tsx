"use client";

import { useEffect, useState } from "react";

type RFIDLog = {
  uid: string;
  time: string;
};

import dynamic from "next/dynamic";
const EmployeeManager = dynamic(() => import("./employee-manager"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <EmployeeManager />
    </main>
  );
}
