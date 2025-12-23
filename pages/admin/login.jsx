import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";

export default function Login() {
  const login = async () => {
    await signInWithEmailAndPassword(auth, "admin@agrimitra.com", "password");
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <button onClick={login} className="px-4 py-2 bg-green-600 text-white rounded">
        Login as Admin
      </button>
    </div>
  );
}