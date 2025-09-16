import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getAllUsersAPI } from "../services/userServices";

const AdminDashboard = () => {
  const { token } = useSelector((state) => state.auth);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: () => getAllUsersAPI(token),
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold animate-pulse">Loading users...</p>
      </div>
    );

  if (isError)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500 text-lg font-semibold">❌ Failed to fetch users</p>
      </div>
    );

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Admin Dashboard 
      </h2>

      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
        <table className="min-w-full text-left bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Email</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Role</th>
            </tr>
          </thead>
          <tbody>
            {data.users.map((u, index) => (
              <tr
                key={u._id}
                className={`${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-blue-50 transition`}
              >
                <td className="px-6 py-3 font-medium text-gray-900">{u.name}</td>
                <td className="px-6 py-3 text-gray-700">{u.email}</td>
                <td
                  className={`px-6 py-3 font-semibold ${
                    u.role === "admin" ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {u.role}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
