"use client";

import { useGetProfileQuery } from "@/store";
export default function ProfilePage() {
  const { data: profile, error, isLoading } = useGetProfileQuery();

  if (isLoading) return <p className="p-4">Loading profile...</p>;
  if (error)
    return (
      <p className="p-4 text-red-600">
        Error loading profile:{" "}
        {"status" in error ? JSON.stringify(error) : "Unknown error"}
      </p>
    );
  if (!profile) return null;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h1 className="text-2xl font-bold mb-6">User Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-semibold mb-1">Username</label>
          <p className="text-gray-700">{profile.username}</p>
        </div>
        <div>
          <label className="block font-semibold mb-1">Email</label>
          <p className="text-gray-700">{profile.email}</p>
        </div>
        <div>
          <label className="block font-semibold mb-1">First Name</label>
          <p className="text-gray-700">{profile.firstName}</p>
        </div>
        <div>
          <label className="block font-semibold mb-1">Last Name</label>
          <p className="text-gray-700">{profile.lastName}</p>
        </div>
        <div>
          <label className="block font-semibold mb-1">Phone Number</label>
          <p className="text-gray-700">{profile.phoneNumber}</p>
        </div>
        <div>
          <label className="block font-semibold mb-1">Status</label>
          <p className="text-gray-700 capitalize">{profile.status}</p>
        </div>
        <div className="md:col-span-2">
          <label className="block font-semibold mb-1">Roles</label>
          <ul className="list-disc list-inside text-gray-700">
            {profile.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
