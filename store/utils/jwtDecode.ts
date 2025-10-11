// utils/jwtDecode.ts
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  username: string;
  roles: [string]; // comma-separated string, e.g. "ROLE_USER,ROLE_ADMIN"
  // add other fields if needed
}

export function decodeToken(
  token: string
): (JwtPayload & { rolesArray: string[] }) | null {
  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return {
      ...decoded,
      rolesArray: decoded.roles ? decoded.roles : [],
    };
  } catch {
    return null;
  }
}

export default decodeToken;
