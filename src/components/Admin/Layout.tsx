"use client";

import { useEffect, useState, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { LayoutDashboard, PlusCircle, LogOut, Menu, X } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false); // ✅ Track client

  useEffect(() => {
    setIsClient(true); // component is running on client

    if (pathname === "/admin/login") return;

    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/login");
    } else {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, [router, pathname]);

  // Keep sidebar always visible on desktop resize
  useEffect(() => {
    if (!isClient) return;

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isClient]);

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: "Add Blog",
      href: "/admin/add-blog",
      icon: <PlusCircle size={18} />,
    },
  ];

  // Skip layout on login page
  if (pathname === "/admin/login") {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Sidebar Backdrop (mobile only) */}
      {isClient && sidebarOpen && window.innerWidth < 768 && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      {isClient && (
        <motion.aside
          initial={false}
          animate={{
            x: sidebarOpen || window.innerWidth >= 768 ? 0 : -260,
          }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 z-40 h-full w-60 transform bg-white shadow-lg md:static md:translate-x-0 dark:bg-gray-900"
        >
          <div className="flex items-center justify-between p-4 md:hidden">
            <h2 className="text-lg font-bold text-black dark:text-white">
              Admin
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-600 dark:text-gray-300"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mt-8 space-y-2 p-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
                  pathname === item.href
                    ? "bg-primary text-white"
                    : "text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-4 w-full px-4">
            <button
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100 dark:hover:bg-gray-700"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </motion.aside>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between bg-white px-4 py-3 shadow dark:bg-gray-900">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-600 md:hidden dark:text-gray-300"
          >
            <Menu size={22} />
          </button>
          <h1 className="text-lg font-semibold text-black dark:text-white">
            Admin Dashboard
          </h1>
        </header>

        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
