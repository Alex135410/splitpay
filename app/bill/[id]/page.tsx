"use client";

import { useEffect, useState } from "react";
import { db } from "../../../lib/firebase";
import { doc, getDoc } from "firebase/firestore";

// Type for your bill
type Bill = {
  name: string;
  people: string[];
  items: unknown[];
};

export default function BillPage({ params }: { params: { id: string } }) {
  const { id } = params;

  const [bill, setBill] = useState<Bill | null>(null);

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const docRef = doc(db, "bills", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setBill(docSnap.data() as Bill);
        } else {
          console.log("No such bill");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchBill();
  }, [id]);

  if (!bill) return <p className="p-6">Loading...</p>;

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">{bill.name}</h1>

      <p className="mt-2 text-gray-500">Bill ID: {id}</p>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">People</h2>
        <p>
          {bill.people.length === 0
            ? "No one added yet"
            : bill.people.join(", ")}
        </p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">Items</h2>
        <p>
          {bill.items.length === 0
            ? "No items yet"
            : "Items exist"}
        </p>
      </div>
    </main>
  );
}