import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/ui/navbar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function HomePage() {
  const cards = await prisma.card.findMany({
    orderBy: { createdAt: "desc" },
  });

  const logs = await prisma.scanLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <>
      <main className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">RFID Attendance Dashboard</h1>
          <p className="text-muted-foreground">
            ESP32 RFID - Scan & Registration System
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Total Cards</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">
              {cards.length}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Total Scans</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">
              {logs.length}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="bg-green-600">ONLINE</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Registered Cards */}
        <Card>
          <CardHeader>
            <CardTitle>Registered Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>UID</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Registered At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cards.map((card) => (
                  <TableRow key={card.id}>
                    <TableCell className="font-mono">{card.uid}</TableCell>
                    <TableCell>{card.owner ?? "-"}</TableCell>
                    <TableCell>
                      {new Date(card.createdAt).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Scan Logs */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Scan Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Card UID</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono">{log.cardUid}</TableCell>
                    <TableCell>
                      {new Date(log.createdAt).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
