"use client";

import { AppDispatch, logout } from "@/store";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

export function LogoutButton() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const hanleLogout = useCallback(() => {
    dispatch(logout());
    router.replace("/login");
  }, [dispatch, router]);

  return (
    <button
      className="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      onClick={hanleLogout}
    >
      Logout
    </button>
  );
}
