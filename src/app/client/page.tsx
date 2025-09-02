"use client";

import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import Swal from "sweetalert2";

type Box = {
  id: number;
  pieces: number;
};

type Order = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  pickup: string;
  delivery: string;
  selfPickup: boolean;
  selfDelivery: boolean;
  boxes: Box[];
};

export default function ClientDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [selfPickup, setSelfPickup] = useState(false);
  const [selfDelivery, setSelfDelivery] = useState(false);
  const [boxes, setBoxes] = useState<Box[]>([]);

  // load orders from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("orders");
    if (stored) {
      setOrders(JSON.parse(stored));
    }
  }, []);

  // save orders to localStorage
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const addBox = () => {
    setBoxes([...boxes, { id: boxes.length + 1, pieces: 0 }]);
  };

  const updateBox = (id: number, pieces: number) => {
    setBoxes(
      boxes.map((box) =>
        box.id === id ? { ...box, pieces: Number(pieces) } : box
      )
    );
  };

  const handleSubmit = () => {
    if (!name || !phone || !company) {
      Swal.fire("Error", "Please fill required fields", "error");
      return;
    }

    const newOrder: Order = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      company,
      pickup,
      delivery,
      selfPickup,
      selfDelivery,
      boxes,
    };

    setOrders([...orders, newOrder]);
    setIsOpen(false);

    Swal.fire("Success", "Order created successfully!", "success");

    // reset form
    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setPickup("");
    setDelivery("");
    setSelfPickup(false);
    setSelfDelivery(false);
    setBoxes([]);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen text-black">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">📦 Client Dashboard</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          ➕ Create Order
        </button>
      </div>

      {/* Order Cards */}
      {orders.length === 0 ? (
        <p className="text-gray-600 text-black">No orders yet. Create one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow p-4 flex flex-col text-black"
            >
              <h2 className="text-lg font-bold">{order.company}</h2>
              <p>👤 {order.name}</p>
              <p>📞 {order.phone}</p>
              <p>📧 {order.email}</p>
              <p>🚚 Pickup: {order.selfPickup ? "Self" : order.pickup}</p>
              <p>📍 Delivery: {order.selfDelivery ? "Self" : order.delivery}</p>
              <p className="font-medium mt-2">📦 Boxes:</p>
              <ul className="ml-4 list-disc">
                {order.boxes.map((box) => (
                  <li key={box.id}>Box {box.id}: {box.pieces} pieces</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 text-black"
      >
        <Dialog.Panel className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl">
          <h2 className="text-xl font-bold mb-4">Create Order</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              placeholder="Pickup Address"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="border p-2 rounded"
              disabled={selfPickup}
            />
            <input
              placeholder="Delivery Address"
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              className="border p-2 rounded"
              disabled={selfDelivery}
            />
          </div>

          <div className="flex items-center space-x-4 mt-3">
            <label>
              <input
                type="checkbox"
                checked={selfPickup}
                onChange={() => setSelfPickup(!selfPickup)}
              />{" "}
              Self Pickup
            </label>
            <label>
              <input
                type="checkbox"
                checked={selfDelivery}
                onChange={() => setSelfDelivery(!selfDelivery)}
              />{" "}
              Self Delivery
            </label>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Boxes</h3>
            <button
              onClick={addBox}
              className="mt-2 px-3 py-1 bg-green-600 text-white rounded"
            >
              ➕ Add Box
            </button>
            {boxes.map((box) => (
              <div key={box.id} className="mt-2 flex items-center space-x-2">
                <span>Box {box.id}:</span>
                <input
                  type="number"
                  placeholder="Pieces"
                  value={box.pieces}
                  onChange={(e) => updateBox(box.id, Number(e.target.value))}
                  className="border p-1 rounded w-24"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end space-x-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Save Order
            </button>
          </div>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
}
