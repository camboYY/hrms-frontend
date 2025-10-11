"use client";

import { useIsLoggedIn } from "@/store";
import { useAuthUser } from "@/store/helpers";
import { LogoutButton } from "./logout";

export function TopNavBar() {
  const isLoggedIn = useIsLoggedIn();
  const { username = "" } = useAuthUser();

  if (!isLoggedIn) {
    return null;
  }

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-1">
      <h1 className="text-lg font-semibold">Dashboard</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">User: {username}</span>
        <LogoutButton />
      </div>
    </header>
  );
}
