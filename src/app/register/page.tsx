"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function RegisterPage() {
  const [uid, setUid] = useState("");
  const [owner, setOwner] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Poll for real scan when waiting
  useEffect(() => {
    if (!waiting) return;
    const interval = setInterval(async () => {
      const res = await fetch("/api/scan/latest-unregistered");
      const data = await res.json();
      if (data.uid) {
        setUid(data.uid);
        setWaiting(false);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [waiting]);

  async function submit() {
    if (!uid || !owner) return;
    await fetch("/api/cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid, owner }),
    });
    setSuccess(true);
    setUid("");
    setOwner("");
    setTimeout(() => setSuccess(false), 2000);
  }

  return (
    <Card className="p-6 max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold mb-4">Register RFID Card</h1>

      {!uid && !waiting && (
        <Button onClick={() => setWaiting(true)} className="w-full mb-4">
          Register a Card
        </Button>
      )}

      {waiting && !uid && (
        <div className="mb-4 flex flex-col items-center">
          <div className="mb-2">Waiting for card scan...</div>
          <div className="text-xs text-gray-500">
            Scan a card on your device to continue.
          </div>
        </div>
      )}

      {uid && (
        <>
          <div className="mb-2">
            <span className="font-semibold">Scanned UID:</span>{" "}
            <span className="font-mono">{uid}</span>
          </div>
          <Input
            placeholder="Owner name"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            className="mb-4"
          />
          <Button onClick={submit} className="w-full mb-2" disabled={!owner}>
            Submit
          </Button>
        </>
      )}

      {success && (
        <div className="text-green-600 mt-2">Card registered successfully!</div>
      )}
    </Card>
  );
}
