"use client";
import { useCheckInMutation } from "@/store";
import React, { FormEvent, useState } from "react";
import toast from "react-hot-toast";

export const CheckInForm: React.FC = () => {
  const [note, setNote] = useState("");
  const [location, setLocation] = useState("");
  const [checkIn, { isLoading }] = useCheckInMutation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await checkIn({ note, location }).unwrap();
      toast.success("Checked in successfully");
    } catch (err) {
      console.error(err);
      toast.error(err.data.message);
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
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border p-2 w-full rounded"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        {isLoading ? "Checking in..." : "Check In"}
      </button>
    </form>
  );
};
