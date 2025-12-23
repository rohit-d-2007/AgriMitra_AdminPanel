import { auth } from "../../lib/firebase";
import { signOut } from "firebase/auth";

export default function Topbar() {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between">
      <h1 className="font-semibold text-lg">Admin Panel</h1>
      <button onClick={() => signOut(auth)} className="text-red-600">Logout</button>
    </header>
  );
}