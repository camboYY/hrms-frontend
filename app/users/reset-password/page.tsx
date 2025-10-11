"use client";
import { useResetPasswordMutation, useSearchUsersQuery } from "@/store";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ResetPasswordPage() {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState(""); // trigger search
  const { data: users, isLoading } = useSearchUsersQuery(search, {
    skip: !search,
  });

  const [resetPassword] = useResetPasswordMutation();
  const [passwords, setPasswords] = useState<Record<string, string>>({});

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(query.trim());
  };

  const handleReset = async (username: string) => {
    const newPassword = passwords[username];
    if (!newPassword) {
      toast.error("⚠️ Please enter a new password first");
      return;
    }

    try {
      const res = await resetPassword({ username, newPassword }).unwrap();
      toast.success(res.message || "✅ Password reset successfully!");
      setPasswords((prev) => ({ ...prev, [username]: "" }));
    } catch (err: any) {
      toast.error(err?.data?.message || "❌ Failed to reset password");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Search & Reset User Password</h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by username or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border rounded p-2"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {/* Results */}
      {isLoading && <p>Loading users...</p>}
      {users && users.length === 0 && (
        <p className="text-gray-500">No users found.</p>
      )}

      {users && users.length > 0 && (
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.username}
              className="border rounded p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-medium">
                  {user.username} ({user.email})
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="password"
                  placeholder="New password"
                  value={passwords[user.username] || ""}
                  onChange={(e) =>
                    setPasswords((prev) => ({
                      ...prev,
                      [user.username]: e.target.value,
                    }))
                  }
                  className="border rounded p-2"
                />
                <button
                  onClick={() => handleReset(user.username)}
                  className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Reset
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
