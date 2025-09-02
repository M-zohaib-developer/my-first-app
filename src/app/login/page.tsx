"use client";
import { useState } from "react";
import Image from "next/image";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      const res = await fetch(
        "https://15c3b17acf34.ngrok-free.app/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      if (!res.ok) {
        alert("Invalid email or password.");
        return;
      }

      const data = await res.json();
      console.log("Login Response:", data);

      // 🔑 Token store
      if (data.access_token) {
        localStorage.setItem("token", data.access_token);
      }

      // 🔐 Role / user_type check
      if (data.user_type === "admin") {
        router.push("/admin");
      } else if (data.user_type === "client") {
        router.push("/client");
      } else {
        alert("Unknown role.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. Try again.");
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
          borderRadius: "12px",
          boxShadow: "0 6px 30px rgba(0,0,0,0.2)",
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
          <div style={{ marginBottom: "20px", textAlign: "center" }}>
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
              backgroundColor: "#43b02a",
              border: "none",
              borderRadius: "30px",
              fontWeight: "600",
              color: "white",
              cursor: "pointer",
              transition: "0.3s",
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
