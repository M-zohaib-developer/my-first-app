"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string[];
}

interface Props {
  setRoles?: (roles: string[]) => void; // parent callback optional
}

const availablePermissions = [
  "Create Users",
  "Manage Support",
  "View Reports",
  "Edit Settings",
];

export default function RoleManagement({ setRoles }: Props) {
  const [localRoles, setLocalRoles] = useState<Role[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load roles from localStorage only once
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("roles") || "[]");
    setLocalRoles(stored);

    if (setRoles) {
      setRoles(stored.map((r: Role) => r.name));
    }
  }, [setRoles]);

  // Save roles to localStorage whenever they change
  useEffect(() => {
    if (localRoles.length > 0) {
      localStorage.setItem("roles", JSON.stringify(localRoles));
    }
    if (setRoles) {
      setRoles(localRoles.map((r) => r.name));
    }
  }, [localRoles, setRoles]);

  const togglePermission = (perm: string) => {
    setPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const addRole = async () => {
    setError("");

    if (!name.trim()) {
      setError("Role Name is required");
      return;
    }

    if (
      localRoles.find(
        (r) => r.name.toLowerCase() === name.trim().toLowerCase()
      )
    ) {
      setError("Role already exists");
      return;
    }

    const newRole: Role = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      permissions,
    };

    try {
      setLoading(true);

      // 🔑 Get token from localStorage
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No token found. Please login first.");
        return;
      }

      const response = await fetch(
        "https://15c3b17acf34.ngrok-free.app/roles/",
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: newRole.name,
            description: newRole.description,
            is_system_role: false,
            is_active: true,
            permissions: newRole.permissions,
          }),
        }
      );

      if (!response.ok) {
        let errMessage = `Error ${response.status}`;
        try {
          const text = await response.text();
          if (text) errMessage = text;
        } catch {
          /* ignore */
        }
        console.error("Error creating role:", errMessage);
        setError(errMessage);
        return;
      }

      const savedRole = await response.json();

      // Add to local state
      const updatedRoles = [
        ...localRoles,
        { ...newRole, id: savedRole.id || newRole.id },
      ];
      setLocalRoles(updatedRoles);

      // Reset form
      setName("");
      setDescription("");
      setPermissions([]);
    } catch (err) {
      console.error("Network error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteRole = (id: number) => {
    // TODO: extend to call DELETE API
    setLocalRoles(localRoles.filter((r) => r.id !== id));
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8 text-black">
      <h1 className="text-3xl font-bold mb-6 text-center">Role Management</h1>

      {/* Role Creation */}
      <div className="bg-white shadow-lg rounded-xl p-6 max-w-lg mx-auto mb-8">
        <h2 className="text-xl font-semibold mb-4">Create New Role</h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Role Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <textarea
            placeholder="Role Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
          />
          <div className="flex flex-col gap-2">
            <span className="font-semibold">Permissions:</span>
            <div className="flex flex-wrap gap-2">
              {availablePermissions.map((perm) => (
                <label key={perm} className="flex items-center gap-2 text-black">
                  <input
                    type="checkbox"
                    checked={permissions.includes(perm)}
                    onChange={() => togglePermission(perm)}
                    className="accent-green-500"
                  />
                  {perm}
                </label>
              ))}
            </div>
          </div>

          {error && <p className="text-red-600 font-semibold">{error}</p>}

          <button
            onClick={addRole}
            disabled={loading}
            className="bg-green-500 text-black font-semibold py-2 px-4 rounded hover:bg-green-600 transition disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Role"}
          </button>

          <div className="mt-4 text-center">
            <Link
              href="/admin"
              className="text-green-600 font-semibold hover:underline"
            >
              Go to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Existing Roles */}
      <div className="mt-8 max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 text-black">
        <h2 className="text-xl font-semibold mb-4">Existing Roles</h2>
        <table className="w-full border-collapse border text-black">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Role Name</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Permissions</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {localRoles.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center">
                  No roles found
                </td>
              </tr>
            ) : (
              localRoles.map((r) => (
                <tr key={r.id} className="text-center">
                  <td className="border p-2">{r.name}</td>
                  <td className="border p-2">{r.description || "-"}</td>
                  <td className="border p-2">
                    {r.permissions.length ? r.permissions.join(", ") : "-"}
                  </td>
                  <td className="border p-2">
                    <button
                      onClick={() => deleteRole(r.id)}
                      className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
