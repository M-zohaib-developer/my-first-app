"use client";
import { useState } from "react";
import Image from "next/image";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address (e.g., user@example.com).");
      return;
    }

    // Check Admin
    if (email === "mzohaib@gmail.com" && password === "admin123") {
      router.push("/admin"); // Redirect to Admin Dashboard
    } else {
      alert("Invalid credentials or not an admin user.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* LOGIN CARD */}
      <div
        style={{
          position: "relative",
          width: "360px",
          minHeight: "500px",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Background diagonal design */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "100%",
            height: "100%",
            background: "linear-gradient(135deg, #43b02a 50%, #1f2a3c 50%)",
            clipPath: "polygon(100% 0, 100% 100%, 60% 100%, 100% 0)",
          }}
        ></div>

        {/* CONTENT */}
        <form
          onSubmit={handleLogin}
          style={{
            position: "relative",
            zIndex: 10,
            padding: "40px 30px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Logo */}
          <div style={{ marginBottom: "20px" }}>
            <Image src="/image.png" alt="MoboCheck" width={160} height={50} />
          </div>

          {/* Email */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #ccc",
              paddingBottom: "5px",
            }}
          >
            <FaEnvelope style={{ marginRight: "8px", color: "#666" }} />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: "14px",
                padding: "8px 0",
                color: "black",
              }}
              required
            />
          </div>

          {/* Password */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #ccc",
              paddingBottom: "5px",
            }}
          >
            <FaLock style={{ marginRight: "8px", color: "black" }} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: "14px",
                padding: "8px 0",
                color: "black",
              }}
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            style={{
              marginTop: "10px",
              width: "100%",
              padding: "12px",
              backgroundColor: "white",
              border: "1px solid #ccc",
              borderRadius: "30px",
              fontWeight: "600",
              color: "#1f2a3c",
              cursor: "pointer",
              boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
            }}
          >
            LOG IN →
          </button>
        </form>
      </div>

      {/* PAGE FOOTER */}
      <div
        style={{
          textAlign: "center",
          fontSize: "12px",
          color: "#666",
          padding: "20px",
        }}
      >
        © 2025{" "}
        <span style={{ color: "#43b02a", fontWeight: "600" }}>MoboCheck</span>
      </div>
    </div>
  );
}
