import { RootState } from "@/store";
import { createSelector } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { useSelector } from "react-redux";

interface JwtPayload {
  roles: [string]; // comma-separated roles string like "ROLE_USER,ROLE_ADMIN"
  userId: number;
  sub: string; // username
}

const token = Cookies.get("accessToken");

export const selectAuthToken = (state: RootState) =>
  state.auth.accessToken || token;
export const selectAuthUser = createSelector(selectAuthToken, (token) => {
  if (!token) return null;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return {
      username: decoded.sub,
      roles: decoded.roles,
      userId: decoded.userId,
    };
  } catch {
    return null;
  }
});

export const useIsAdmin = () => {
  const user = useSelector(selectAuthUser);
  return !!user?.roles?.includes("ROLE_ADMIN");
};

export const useIsHR = () => {
  const user = useSelector(selectAuthUser);
  return !!user?.roles?.includes("ROLE_HR");
};

export const useIsManager = () => {
  const user = useSelector(selectAuthUser);
  return !!user?.roles?.includes("ROLE_MANAGER");
};

export const useIsEmployee = () => {
  const user = useSelector(selectAuthUser);
  return !!user?.roles?.includes("ROLE_EMPLOYEE");
};

export const useIsLoggedIn = () => {
  const token = useSelector(selectAuthToken);
  return !!token;
};

export const useAuthUser = () => {
  const user = useSelector(selectAuthUser);
  return user ?? { username: "", roles: [], userId: null };
};

export const useAuthUserId = () => {
  const user = useSelector(selectAuthUser);
  return user?.userId;
};

export const useHavingPendingApprovals = () => {
  const user = useSelector(selectAuthUser);
  return !!user?.roles?.includes("ROLE_MANAGER") ? user?.userId : null;
};
