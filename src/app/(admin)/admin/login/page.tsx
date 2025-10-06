"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.access_token);
      api.defaults.headers.common["Authorization"] =
        `Bearer ${res.data.access_token}`;
      router.push("/admin/dashboard");
    } catch (err) {
      console.error("Login failed", err);
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="dark:bg-dark flex min-h-screen items-center justify-center bg-gray-100">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg dark:bg-gray-900"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-black dark:text-white">
          Admin Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="flex items-center rounded-md border border-gray-300 bg-gray-50 p-2 dark:border-gray-700 dark:bg-gray-800">
            <Mail className="mr-2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-transparent text-sm outline-none dark:text-white"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center rounded-md border border-gray-300 bg-gray-50 p-2 dark:border-gray-700 dark:bg-gray-800">
            <Lock className="mr-2 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-transparent text-sm outline-none dark:text-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary/90 w-full rounded-md px-4 py-2 text-white transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default LoginPage;
