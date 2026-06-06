import { useCallback } from "react";
import { useAppSelector } from "./index";
import type { UserRole } from "../types/user";

export function useAuth() {
  const { user, token, loading } = useAppSelector((s) => s.auth);
  const isAuthenticated = !!token && !!user;

  const hasRole = useCallback(
    (...roles: UserRole[]) =>
      isAuthenticated && user ? roles.includes(user.role) : false,
    [isAuthenticated, user],
  );

  return { user, token, loading, isAuthenticated, hasRole };
}
