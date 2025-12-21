"use client";

import { useIsLoggedIn } from "@/store";
import { useIsAdmin, useIsHR } from "@/store/helpers";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export function Sidebar() {
  const isLoggedIn = useIsLoggedIn();
  const isAdmin = useIsAdmin();
  const isHR = useIsHR();
  const pathname = usePathname();

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const sidebarLinks = useMemo(
    () => [
      {
        name: "Dashboard",
        href: "/dashboard",
      },
      { name: "Leaves", href: "/leaves" },
      { name: "Profile", href: "/profile" },
      { name: "Attendance", href: "/attendance" },
      ...(isAdmin
        ? [
            { name: "Employees", href: "/employees" },
            {
              name: "Auth Config",
              href: "/users",
              children: [
                { name: "Auth Users", href: "/users/auth-users" },
                { name: "Roles", href: "/users/roles" },
                { name: "Permissions", href: "/users/permissions" },
                { name: "Reset Password", href: "/users/reset-password" },
              ],
            },
            {
              name: "Settings",
              href: "/settings",
              children: [
                { name: "Leave Setting", href: "/settings/leave-type-setting" },
                { name: "Leave Balance", href: "/settings/leave-balance" },
                { name: "Positions", href: "/settings/positions" },
                ...(isAdmin
                  ? [{ name: "Department", href: "/settings/departments" }]
                  : []),
              ],
            },
          ]
        : []),
      ...(isHR ? [{ name: "Payroll", href: "/payroll" }] : []),
    ],
    []
  );

  // Auto expand parent menu if current route is inside
  useEffect(() => {
    const parent = sidebarLinks.find((link) =>
      link.children?.some((child) => pathname.startsWith(child.href))
    );
    if (parent) {
      setOpenMenu(parent.name);
    } else {
      setOpenMenu(null);
    }
  }, [pathname, sidebarLinks]);

  if (!isLoggedIn) {
    return null;
  }

  const toggleMenu = (menu: string) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeMenu = () => {
    setOpenMenu(null);
  };

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-4 space-y-2">
      <h2 className="text-xl font-bold mb-6">HRMS</h2>
      <nav className="space-y-1">
        {sidebarLinks.map((link) => {
          const isActive =
            pathname === link.href || pathname.startsWith(link.href + "/");

          if (link.children) {
            const isOpen = openMenu === link.name;

            return (
              <div key={link.href}>
                <button
                  onClick={() => toggleMenu(link.name)}
                  className={`w-full flex justify-between items-center px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white font-semibold"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                  type="button"
                >
                  <span>{link.name}</span>
                  <span>{isOpen ? "▾" : "▸"}</span>
                </button>
                {isOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    {link.children.map((child) => {
                      const isChildActive = pathname.startsWith(child.href);
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenu} // close submenu on child click
                          className={`block px-3 py-2 rounded-lg transition-colors ${
                            isChildActive
                              ? "bg-blue-500 text-white font-semibold"
                              : "text-gray-300 hover:bg-gray-700 hover:text-white"
                          }`}
                        >
                          {child.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // For links without children, clicking closes any open submenu
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`block px-4 py-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
