"use client";
import { useState, useEffect } from "react";

export default function RoleManagement() {
  const [roles, setRoles] = useState<string[]>([]);
  const [newRole, setNewRole] = useState("");

  useEffect(() => {
    const storedRoles = localStorage.getItem("roles");
    if (storedRoles) setRoles(JSON.parse(storedRoles));
  }, []);

  useEffect(() => {
    localStorage.setItem("roles", JSON.stringify(roles));
  }, [roles]);

  const addRole = () => {
    const role = newRole.trim();
    if (!role) return alert("Role cannot be empty.");
    if (roles.includes(role)) return alert("Role already exists.");

    setRoles([...roles, role]);
    setNewRole("");
  };

  const deleteRole = (roleToDelete: string) => {
    setRoles(roles.filter((r) => r !== roleToDelete));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Role Management</h2>

      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="New Role"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          className="border px-4 py-2 rounded w-full"
        />
        <button
          onClick={addRole}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Add Role
        </button>
      </div>

      <ul className="list-disc pl-5">
        {roles.map((r) => (
          <li key={r} className="mb-2 flex justify-between items-center">
            {r}
            <button
              onClick={() => deleteRole(r)}
              className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
