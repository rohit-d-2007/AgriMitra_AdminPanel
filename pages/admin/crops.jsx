import AdminLayout from "../../components/admin/AdminLayout";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

export default function Crops() {
  const addCrop = async () => {
    await addDoc(collection(db, "crops"), {
      name: "Wheat",
      season: "Rabi"
    });
  };

  return (
    <AdminLayout>
      <h2 className="text-xl mb-4">Crop Management</h2>
      <button onClick={addCrop} className="bg-green-600 text-white px-4 py-2 rounded">
        Add Sample Crop
      </button>
    </AdminLayout>
  );
}