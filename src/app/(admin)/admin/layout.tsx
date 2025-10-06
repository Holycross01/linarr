import type { Metadata } from "next";
import AdminLayout from "@/components/Admin/Layout";

export const metadata: Metadata = {
  title: "Admin | Linar Studios",
  description: "Admin dashboard for managing blogs and content.",
};

// 👇 This overrides the global layout for all /admin/* pages
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayout>{children}</AdminLayout>;
}
