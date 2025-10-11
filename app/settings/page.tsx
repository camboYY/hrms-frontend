"use client";

import { useState } from "react";
import { AdminSettings, PersonalSettings } from "./components";
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">⚙️ HRMS Settings</h1>

      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab("personal")}
          className={`px-4 py-2 font-medium ${
            activeTab === "personal"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500"
          }`}
        >
          Personal Settings
        </button>
        <button
          onClick={() => setActiveTab("admin")}
          className={`px-4 py-2 font-medium ${
            activeTab === "admin"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500"
          }`}
        >
          Admin Settings
        </button>
      </div>

      {/* Content */}
      {activeTab === "personal" ? <PersonalSettings /> : <AdminSettings />}
    </div>
  );
}
