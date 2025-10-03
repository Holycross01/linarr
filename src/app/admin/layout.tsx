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
  return (
    <html lang="en">
      <body className="bg-gray-100 dark:bg-gray-900">
        <AdminLayout>{children}</AdminLayout>
      </body>
    </html>
  );
}
