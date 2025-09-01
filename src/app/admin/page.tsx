// "use client";
// import { useState, useEffect } from "react";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   role: "client" | "enterprise" | "admin";
// }

// export default function AdminPage() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [role, setRole] = useState<"client" | "enterprise" | "admin">("client");

//   // Load users from localStorage
//   useEffect(() => {
//     const stored = localStorage.getItem("users");
//     if (stored) setUsers(JSON.parse(stored));
//   }, []);

//   // Save users to localStorage
//   useEffect(() => {
//     localStorage.setItem("users", JSON.stringify(users));
//   }, [users]);

//   // Create user with validation
//   const addUser = () => {
//     if (!name.trim()) {
//       alert("Name is required");
//       return;
//     }
//     if (!email.trim()) {
//       alert("Email is required");
//       return;
//     }
//     // Email format validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       alert("Please enter a valid email address (e.g., user@example.com).");
//       return;
//     }

//     const newUser: User = {
//       id: Date.now(),
//       name,
//       email,
//       role,
//     };

//     setUsers([...users, newUser]);
//     setName("");
//     setEmail("");
//   };

//   // Delete user
//   const deleteUser = (id: number) => {
//     setUsers(users.filter((u) => u.id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-8 text-black">
//       <h1 className="text-3xl font-bold mb-6 text-center">
//         MoboCheck Admin Dashboard
//       </h1>

//       {/* Create User */}
//       <div className="bg-white p-6 rounded-lg shadow-md mb-8">
//         <h2 className="text-xl font-semibold mb-4">Create User</h2>
//         <div className="flex flex-col sm:flex-row gap-4">
//           <input
//             type="text"
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border px-4 py-2 rounded w-full"
//             required
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border px-4 py-2 rounded w-full"
//             required
//           />
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value as User["role"])}
//             className="border px-4 py-2 rounded"
//           >
//             <option value="client">Client</option>
//             <option value="enterprise">Enterprise</option>
//             <option value="admin">Admin</option>
//           </select>
//           <button
//             onClick={addUser}
//             className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
//           >
//             Add
//           </button>
//         </div>
//       </div>

//       {/* User Table */}
//       <div className="bg-white p-6 rounded-lg shadow-md">
//         <h2 className="text-xl font-semibold mb-4">Manage Users</h2>
//         <table className="w-full border">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="p-2 border">Name</th>
//               <th className="p-2 border">Email</th>
//               <th className="p-2 border">Role</th>
//               <th className="p-2 border">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.length === 0 ? (
//               <tr>
//                 <td colSpan={4} className="p-4 text-center">
//                   No users found
//                 </td>
//               </tr>
//             ) : (
//               users.map((u) => (
//                 <tr key={u.id} className="text-center">
//                   <td className="p-2 border">{u.name}</td>
//                   <td className="p-2 border">{u.email}</td>
//                   <td className="p-2 border">{u.role}</td>
//                   <td className="p-2 border">
//                     <button
//                       onClick={() => deleteUser(u.id)}
//                       className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
"use client";
import { useState } from "react";
import UserManagement from "./UserManagement";
import RoleManagement from "./RoleManagement";
import SupportManagement from "./SupportManagement";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"users" | "roles" | "support">(
    "users"
  );

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-blue-700 mb-4">MoboCheck Admin</h1>
        <button
          className={`text-left p-2 rounded ${activeTab === "users" ? "bg-blue-600 text-white" : "hover:bg-gray-200"}`}
          onClick={() => setActiveTab("users")}
        >
          User Management
        </button>
        <button
          className={`text-left p-2 rounded ${activeTab === "roles" ? "bg-blue-600 text-white" : "hover:bg-gray-200"}`}
          onClick={() => setActiveTab("roles")}
        >
          Role Management
        </button>
        <button
          className={`text-left p-2 rounded ${activeTab === "support" ? "bg-blue-600 text-white" : "hover:bg-gray-200"}`}
          onClick={() => setActiveTab("support")}
        >
          Support Management
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {activeTab === "users" && <UserManagement />}
        {activeTab === "roles" && <RoleManagement />}
        {activeTab === "support" && <SupportManagement />}
      </div>
    </div>
  );
}
