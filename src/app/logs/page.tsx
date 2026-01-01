import { prisma } from "@/lib/prisma";

export default async function LogsPage() {
  const logs = await prisma.scanLog.findMany({
    orderBy: { createdAt: "desc" },
  });
  // Fetch owners for each log
  const cardUids = Array.from(new Set(logs.map((l) => l.cardUid))).filter(
    (uid): uid is string => uid !== null
  );
  const cards = await prisma.card.findMany({
    where: { uid: { in: cardUids } },
  });
  const cardMap = Object.fromEntries(cards.map((c) => [c.uid, c.owner]));

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Scan Logs</h1>

      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">UID</th>
            <th className="border p-2">Owner</th>
            <th className="border p-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((l) => (
            <tr key={l.id}>
              <td className="border p-2">{l.cardUid}</td>
              <td className="border p-2">{l.cardUid ? cardMap[l.cardUid] ?? "-" : "-"}</td>
              <td className="border p-2">
                {new Date(l.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
