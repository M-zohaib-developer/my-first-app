"use client";
import { useState, useEffect } from "react";

interface Ticket {
  id: number;
  userEmail: string;
  message: string;
  status: "open" | "in-progress" | "resolved";
  priority: "high" | "medium" | "low";
  createdAt: string;
  resolvedAt?: string;
}

export default function SupportManagement() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");

  useEffect(() => {
    const stored = localStorage.getItem("tickets");
    if (stored) setTickets(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  const addTicket = () => {
    if (!message.trim()) return alert("Message cannot be empty.");
    const newTicket: Ticket = {
      id: Date.now(),
      userEmail: "user@example.com",
      message,
      status: "open",
      priority,
      createdAt: new Date().toISOString(),
    };
    setTickets([...tickets, newTicket]);
    setMessage("");
    setPriority("medium");
  };

  const toggleStatus = (id: number) => {
    setTickets(
      tickets.map((t) =>
        t.id === id
          ? {
              ...t,
              status: t.status === "resolved" ? "open" : "resolved",
              resolvedAt: t.status === "resolved" ? undefined : new Date().toISOString(),
            }
          : t
      )
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-black mb-8">
      <h2 className="text-xl font-semibold mb-4">Support Management</h2>

      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Support message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border px-4 py-2 rounded w-full"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Ticket["priority"])}
          className="border px-4 py-2 rounded"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button
          onClick={addTicket}
          className="bg-blue-600 text-black px-6 py-2 rounded hover:bg-blue-700"
        >
          Add Ticket
        </button>
      </div>

      <table className="w-full border text-black">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">User Email</th>
            <th className="p-2 border">Message</th>
            <th className="p-2 border">Priority</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-4 text-center">
                No tickets found
              </td>
            </tr>
          ) : (
            tickets.map((t) => (
              <tr key={t.id} className="text-center">
                <td className="p-2 border">{t.userEmail}</td>
                <td className="p-2 border">{t.message}</td>
                <td className="p-2 border">{t.priority}</td>
                <td className="p-2 border">{t.status}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => toggleStatus(t.id)}
                    className="bg-green-600 text-black px-3 py-1 rounded hover:bg-green-700"
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
