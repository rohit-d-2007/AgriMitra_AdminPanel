import AdminLayout from "../../components/admin/AdminLayout";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

export default function LiveUpdates() {
  const addUpdate = async () => {
    await addDoc(collection(db, "updates"), {
      title: "Weather Alert",
      message: "Heavy rain expected"
    });
  };

  return (
    <AdminLayout>
      <h2 className="text-xl mb-4">Live Updates</h2>
      <button onClick={addUpdate} className="bg-green-600 text-white px-4 py-2 rounded">
        Add Update
      </button>
    </AdminLayout>
  );
}