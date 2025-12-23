import AdminLayout from "../../components/admin/AdminLayout";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", users: 40 },
  { name: "Tue", users: 60 },
  { name: "Wed", users: 80 },
];

export default function Dashboard() {
  return (
    <AdminLayout>
      <h2 className="text-xl font-semibold mb-4">Analytics</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="users" />
        </LineChart>
      </ResponsiveContainer>
    </AdminLayout>
  );
}