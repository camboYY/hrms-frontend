"use client";

import { useAddPayrollItemsMutation } from "@/store";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function AddItemsPage() {
  const { id } = useParams();
  const [items, setItems] = useState([
    { name: "", amount: 0, type: "ALLOWANCE", payrollId: Number(id) },
  ]);
  const [addItems] = useAddPayrollItemsMutation();

  const submit = async () => {
    try {
      await addItems({ payrollId: Number(id), items });
      toast.success("Items added");
    } catch (err) {
      toast.error("Failed to add items: " + err);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow">
      <h1 className="font-semibold text-lg">Add Payroll Items</h1>

      {items.map((item, i) => (
        <div key={i} className="mt-3 space-y-2">
          <input
            className="input"
            placeholder="Item name"
            onChange={(e) => (item.name = e.target.value)}
          />
          <input
            type="number"
            className="input"
            placeholder="Amount"
            onChange={(e) => (item.amount = Number(e.target.value))}
          />
          <select
            className="input"
            onChange={(e) => (item.type = e.target.value)}
          >
            <option value="ALLOWANCE">Allowance</option>
            <option value="DEDUCTION">Deduction</option>
          </select>
        </div>
      ))}

      <button onClick={submit} className="btn-primary mt-4 w-full">
        Save
      </button>
    </div>
  );
}
