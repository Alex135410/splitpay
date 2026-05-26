"use client";

import { useState } from "react";

export default function CreateBill() {
  const [billName, setBillName] = useState("");

  const handleCreate = () => {
    alert("Bill created: " + billName);
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Create a Bill</h1>

      <input
        type="text"
        placeholder="Dinner name..."
        value={billName}
        onChange={(e) => setBillName(e.target.value)}
        className="border p-2 mt-4 w-full"
      />

      <button
        onClick={handleCreate}
        className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
      >
        Create Bill
      </button>
    </main>
  );
}