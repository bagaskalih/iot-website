"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card as UICard } from "@/components/ui/card";

import { Modal } from "@/components/ui/modal";
import { Toast } from "@/components/ui/toast";

// Registration state API
async function setRegistrationState(open: boolean) {
  await fetch("/api/scan/latest-unregistered", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ registrationOpen: open }),
  });
}

type Card = {
  id: number;
  uid: string;
  owner: string;
  [key: string]: any; // Add this if there are extra fields you want to allow
};

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [registerUid, setRegisterUid] = useState("");
  const [registerOwner, setRegisterOwner] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editOwner, setEditOwner] = useState("");
  const [toast, setToast] = useState("");

  // Fetch cards
  async function fetchCards() {
    const res = await fetch("/api/cards");
    setCards(await res.json());
  }
  useEffect(() => {
    fetchCards();
  }, []);

  // Poll for unregistered scan only when modal is open
  useEffect(() => {
    if (!showModal) return;
    const interval = setInterval(async () => {
      const res = await fetch("/api/scan/latest-unregistered");
      const data = await res.json();
      if (data.uid) {
        // Check if card is already registered
        const exists = cards.some((c: any) => c.uid === data.uid);
        if (exists) {
          setToast("Card already registered.");
          setTimeout(() => setToast(""), 3000);
          setRegisterUid("");
          setShowModal(false);
          setRegistrationState(false);
        } else {
          setRegisterUid(data.uid);
        }
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [showModal, cards]);

  // Register card
  async function handleRegister() {
    await fetch("/api/cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid: registerUid, owner: registerOwner }),
    });
    setShowModal(false);
    setRegisterUid("");
    setRegisterOwner("");
    fetchCards();
    setToast("Card registered successfully!");
    setTimeout(() => setToast(""), 2000);
  }

  // Edit card
  async function handleEdit() {
    await fetch(`/api/cards/${editId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ owner: editOwner }),
    });
    setCards(
      cards.map((c: any) => (c.id === editId ? { ...c, owner: editOwner } : c))
    );
    setEditId(null);
    setEditOwner("");
    setToast("Card updated.");
    setTimeout(() => setToast(""), 2000);
    // Optionally, still fetchCards() to sync with backend
    // fetchCards();
  }

  // Remove card
  async function handleRemove(id: number) {
    await fetch(`/api/cards/${id}`, { method: "DELETE" });
    fetchCards();
    setToast("Card removed.");
    setTimeout(() => setToast(""), 2000);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Registered Cards</h1>
      <Button
        className="mb-4"
        onClick={async () => {
          setShowModal(true);
          await setRegistrationState(true);
        }}
      >
        Register a Card
      </Button>
      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">UID</th>
            <th className="border p-2">Owner</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((c: any) => (
            <tr key={c.id}>
              <td className="border p-2 font-mono">{c.uid}</td>
              <td className="border p-2">
                {editId === c.id ? (
                  <Input
                    value={editOwner}
                    onChange={(e) => setEditOwner(e.target.value)}
                  />
                ) : (
                  c.owner
                )}
              </td>
              <td className="border p-2 flex gap-2">
                {editId === c.id ? (
                  <>
                    <Button size="sm" onClick={handleEdit}>
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="sm"
                      onClick={() => {
                        setEditId(c.id);
                        setEditOwner(c.owner ?? "");
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleRemove(c.id)}
                    >
                      Remove
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal
        open={showModal}
        onClose={async () => {
          setShowModal(false);
          setRegisterUid("");
          setRegisterOwner("");
          await setRegistrationState(false);
        }}
      >
        <h2 className="text-lg font-bold mb-4">Register RFID Card</h2>
        {registerUid ? (
          <div className="mb-2">
            Scanned UID: <span className="font-mono">{registerUid}</span>
          </div>
        ) : (
          <>
            <div className="mb-2">Waiting for card scan...</div>
            <div className="mb-2 text-gray-500">Scan a card to register</div>
          </>
        )}
        <Input
          placeholder="Owner name"
          value={registerOwner}
          onChange={(e) => setRegisterOwner(e.target.value)}
          className="mb-4"
        />
        <Button
          onClick={handleRegister}
          className="w-full"
          disabled={!registerUid || !registerOwner}
        >
          Submit
        </Button>
      </Modal>
      <Toast message={toast} show={!!toast} />
    </div>
  );
}
