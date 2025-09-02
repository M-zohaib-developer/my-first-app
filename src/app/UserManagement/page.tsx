"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Swal from "sweetalert2";
import Link from "next/link";
import Image from "next/image";

// ✅ Zod schema for validation
const userSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  role: z.string().min(2, "Role is required"),
  permissions: z.array(z.string()).min(1, "Select at least 1 permission"),
});

type UserFormData = z.infer<typeof userSchema>;

export default function UserManagementPage() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      permissions: [],
    },
  });

  const permissions = [
    "Read",
    "Write",
    "Update",
    "Delete",
    "Export",
    "Manage Roles",
  ];

  // Watch selected permissions
  const selectedPermissions = watch("permissions");

  // ✅ Save to localStorage
  // ✅ Save to localStorage
 // ✅ Save to backend API
const onSubmit = async (data: UserFormData) => {
  try {
    // 🔑 Get token from localStorage
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire({
        icon: "error",
        title: "Unauthorized",
        text: "No token found. Please login again.",
      });
      return;
    }

    // ✅ Prepare request body for API
    const newUser = {
      email: data.email,
      username: data.name,
      full_name: data.name,
      password: "defaultPass123", // ⚠️ backend requires password, adjust if needed
      role_ids: [data.role], // ⚠️ change this if your backend expects role_id array
      permissions: data.permissions,
      phone: data.phone,
    };

    // ✅ Call backend
    const response = await fetch(
      "https://15c3b17acf34.ngrok-free.app/users/",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newUser),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ API Error:", errorText);
      Swal.fire({
        icon: "error",
        title: "API Error",
        text: errorText || "Something went wrong.",
      });
      return;
    }

    const savedUser = await response.json();

    // ✅ Console log full response
    console.log("✅ User created successfully:", savedUser);

    Swal.fire({
      icon: "success",
      title: "User Created",
      text: "User has been created successfully!",
      showConfirmButton: false,
      timer: 2000,
    });

    reset(); // clear form
  } catch (err) {
    console.error("🌐 Network error:", err);
    Swal.fire({
      icon: "error",
      title: "Network Error",
      text: "Unable to reach the server. Please try again.",
    });
  }
};


  // ✅ Navbar component
  const Navbar = () => (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-md text-black">
      <div className="flex items-center space-x-3">
        <Image
          src="/image.png"
          alt="MoboCheck Logo"
          width={200}
          height={40}
          className="rounded-full"
        />
      </div>
      <div className="space-x-6">
        <Link href="/admin" className="hover:text-blue-400">
          Dashboard
        </Link>
        <Link href="/UserManagement" className="hover:text-blue-400">
          User Management
        </Link>
        <Link href="/RoleManagement" className="hover:text-blue-400">
          Role Management
        </Link>
      </div>
      <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center">
        👤
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-100 text-black">
      <Navbar />
      <div className="flex justify-center items-center mt-10">
        <div className="bg-white shadow-lg rounded-2xl w-full max-w-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Create New User
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block font-medium text-gray-700">Name</label>
              <input
                {...register("name")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
                placeholder="Enter full name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block font-medium text-gray-700">Email</label>
              <input
                {...register("email")}
                type="email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
                placeholder="Enter email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block font-medium text-gray-700">Phone</label>
              <input
                {...register("phone")}
                type="tel"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
                placeholder="Enter phone number"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone.message}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block font-medium text-gray-700">Role</label>
              <select
                {...register("role")}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a role
                </option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Staff">Staff</option>
                <option value="Technician">Technician</option>
              </select>
              {errors.role && (
                <p className="text-red-500 text-sm">{errors.role.message}</p>
              )}
            </div>

            {/* Permissions Multi-Select */}
            <div className="text-black">
              <label className="block font-medium text-gray-700">
                Permissions
              </label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {permissions.map((perm) => (
                  <label key={perm} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      value={perm}
                      checked={selectedPermissions?.includes(perm)}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (selectedPermissions?.includes(value)) {
                          setValue(
                            "permissions",
                            selectedPermissions.filter((p) => p !== value)
                          );
                        } else {
                          setValue("permissions", [
                            ...(selectedPermissions || []),
                            value,
                          ]);
                        }
                      }}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                    <span>{perm}</span>
                  </label>
                ))}
              </div>
              {errors.permissions && (
                <p className="text-red-500 text-sm">
                  {errors.permissions.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Create User
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
