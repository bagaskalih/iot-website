import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full bg-gray-100 py-3 px-6 flex items-center justify-between mb-8 shadow">
      <div className="font-bold text-lg">RFID System</div>
      <div className="flex gap-4">
        <Link href="/">
          <span className="hover:underline">Home</span>
        </Link>
        <Link href="/cards">
          <span className="hover:underline">Cards</span>
        </Link>
        <Link href="/logs">
          <span className="hover:underline">Logs</span>
        </Link>
      </div>
    </nav>
  );
}
