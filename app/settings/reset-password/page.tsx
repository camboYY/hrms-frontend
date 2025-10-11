"use client";

import { useResetPasswordMutation } from "@/store";
import { useAuthUser, useIsAdmin } from "@/store/helpers";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ResetPasswordPage() {
  const isAdmin = useIsAdmin();
  const { username = "" } = useAuthUser();
  const router = useRouter();

  useEffect(() => {
    if (!isAdmin) {
      toast.error("⛔ Access denied: Admins only");
      router.replace("/dashboard");
    }
  }, [isAdmin, router]);

  const [form, setForm] = useState({ username: "", newPassword: "" });
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Prevent UI flash for unauthorized users
  if (!isAdmin) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await resetPassword(form).unwrap();
      toast.success("✅ Password reset successful!");
      setForm({ username: "", newPassword: "" });
    } catch (err: any) {
      toast.error(err?.data?.message || "❌ Failed to reset password");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">🔑 Reset Password</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow p-6 rounded-lg max-w-md space-y-4"
      >
        <div>
          <label className="block text-sm font-medium">Username</label>
          <input
            type="text"
            name="username"
            value={form.username || username}
            onChange={handleChange}
            required
            className="mt-1 w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">New Password</label>
          <input
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleChange}
            required
            className="mt-1 w-full border rounded p-2"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full cursor-pointer bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isLoading ? "Updating..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
