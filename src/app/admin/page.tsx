"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaBell, FaUserCircle } from "react-icons/fa";

interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  role_ids: string[];
  permissions: string[];
  is_active: boolean;
}

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const API_URL = "https://3137fba2b7e9.ngrok-free.app";

  // ✅ Fetch users from API
const fetchUsers = async () => {
  setLoading(true);
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("⚠️ Token not found in localStorage");
      setLoading(false);
      return;
    }

    const res = await fetch(`${API_URL}/users/`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json",  // ✅ same as your curl
      },
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`API Error ${res.status}: ${text}`);
    }

    const data: User[] = await res.json();
    console.log("📌 Users fetched:", data);
    setUsers(data);

  } catch (err) {
    console.error("❌ Fetch users error:", err);
  } finally {
    setLoading(false);
  }
};



  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const updateUser = () => {
    if (!editingUser) return;
    const updated = users.map((u) =>
      u.id === editingUser.id ? editingUser : u
    );
    setUsers(updated);
    setShowModal(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="flex items-center gap-2 p-4 border-b">
          <Image src="/image.png" alt="MoboCheck" width={40} height={40} />
          <span className="text-xl font-bold text-green-600">MoboCheck</span>
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <a href="/dashboard" className="block px-3 py-2 rounded hover:bg-gray-200">
            Dashboard
          </a>
          <a href="/UserManagement" className="block px-3 py-2 rounded hover:bg-gray-200">
            User Management
          </a>
          <a href="/RoleManagement" className="block px-3 py-2 rounded hover:bg-gray-200">
            Role Management
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow flex justify-between items-center px-6 py-3">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded-lg px-3 py-1 w-72"
          />
          <div className="flex items-center gap-4">
            <FaBell className="text-gray-600 text-xl cursor-pointer" />
            <FaUserCircle className="text-gray-600 text-2xl cursor-pointer" />
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {users.length === 0 ? (
                <p className="col-span-full text-center text-gray-500">
                  No users found.
                </p>
              ) : (
                users.map((user) => (
                  <div
                    key={user.id}
                    className="bg-white rounded-xl shadow p-4 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-lg font-semibold">{user.full_name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="mt-2 text-sm">
                        <span className="font-semibold">Username:</span>{" "}
                        {user.username}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Active:</span>{" "}
                        {user.is_active ? "✅ Yes" : "❌ No"}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Roles:</span>{" "}
                        {user.role_ids?.join(", ") || "-"}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Permissions:</span>{" "}
                        {user.permissions?.join(", ") || "-"}
                      </p>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                        onClick={() => {
                          setEditingUser(user);
                          setShowModal(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>

      {/* Edit Modal */}
      {showModal && editingUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Edit User</h2>
            <input
              type="text"
              value={editingUser.full_name}
              onChange={(e) =>
                setEditingUser({ ...editingUser, full_name: e.target.value })
              }
              className="w-full mb-3 border px-3 py-2 rounded"
            />
            <input
              type="email"
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
              className="w-full mb-3 border px-3 py-2 rounded"
            />
            <input
              type="text"
              value={editingUser.username}
              onChange={(e) =>
                setEditingUser({ ...editingUser, username: e.target.value })
              }
              className="w-full mb-3 border px-3 py-2 rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={updateUser}
                className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
