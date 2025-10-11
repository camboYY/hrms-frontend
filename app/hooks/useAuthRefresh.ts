// app/hooks/useAuthRefresh.ts
"use client";

import Cookies from "js-cookie";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  logout,
  RootState,
  setCredentials,
  useRefreshTokenMutation,
} from "@/store";

export function useAuthRefresh() {
  const dispatch = useDispatch();
  const refreshToken =
    useSelector((state: RootState) => state.auth.refreshToken) ||
    Cookies.get("refreshToken");
  const [refresh] = useRefreshTokenMutation();

  useEffect(() => {
    if (!refreshToken) return;

    const interval = setInterval(async () => {
      try {
        const res = await refresh({ token: refreshToken }).unwrap();
        dispatch(setCredentials(res));
        console.log("✅ Token refreshed");
      } catch (err) {
        console.error("❌ Refresh failed:", err);
        dispatch(logout());
      }
    }, 10 * 60 * 1000); // refresh every 10 min

    return () => clearInterval(interval);
  }, [refreshToken, refresh, dispatch]);
}
