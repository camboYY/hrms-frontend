"use client";
import { useCheckOutMutation } from "@/store";
import React, { FormEvent, useState } from "react";
import toast from "react-hot-toast";

export const CheckOutForm: React.FC = () => {
  const [note, setNote] = useState("");
  const [checkOut, { isLoading }] = useCheckOutMutation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await checkOut({ note }).unwrap(); // call the mutation
      toast.success("Checked out successfully");
      setNote(""); // reset input
    } catch (err: unknown | { data: { message: string } }) {
      console.error(err);
      toast.error(err?.data?.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white shadow rounded space-y-4"
    >
      <input
        type="text"
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
      >
        {isLoading ? "Checking out..." : "Check Out"}
      </button>
    </form>
  );
};
