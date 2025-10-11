"use client";
import { useCreateUserMutation, useCreateUserProfileMutation } from "@/store";
import { useAuthUser } from "@/store/helpers";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface AddUserModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void; // callback to refresh user list
}

export function AddUserModal({ open, onClose, onSuccess }: AddUserModalProps) {
  const { username = "" } = useAuthUser();
  const [isClient, setIsClient] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    status: "-",
  });

  const [register, { isLoading }] = useCreateUserMutation();
  const [createUserProfile, { isLoading: isLoading2 }] =
    useCreateUserProfileMutation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({
        username: form.username,
        email: form.email,
        password: form.password,
        status: form.status,
      }).unwrap();

      toast.success("🎉 User created successfully!");
      setForm({
        username,
        email: "",
        password: "",
        status: "",
      });

      onClose();
      onSuccess(); // refresh list
    } catch (err: any) {
      console.log({ err });

      toast.error(err?.data?.message || "❌ Failed to create user");
    }
  };

  useEffect(() => setIsClient(true), []);

  if (!isClient) return null;

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -30 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md"
          >
            <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4 relative">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                  ✖
                </button>

                <h1 className="text-2xl font-bold text-center">Add New User</h1>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                  />
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                  />

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                  >
                    <option value="-">Select Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>

                  <button
                    type="submit"
                    disabled={isLoading || isLoading2}
                    className="w-full coursor-pointer bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                  >
                    {isLoading || isLoading2 ? "Saving..." : "Save User"}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
