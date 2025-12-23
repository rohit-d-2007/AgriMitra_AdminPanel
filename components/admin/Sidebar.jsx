import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-green-800 text-white p-5">
      <h2 className="text-xl font-bold mb-6">AgriMitra Admin</h2>
      <nav className="space-y-3">
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/crops">Crops</Link>
        <Link href="/admin/live-updates">Live Updates</Link>
      </nav>
    </aside>
  );
}