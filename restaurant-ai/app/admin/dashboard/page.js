"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("admin-auth");
      if (!isAuth) {
        router.replace("/admin");
      }
    }
  }, [router]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f1f5f9" }}>
      <div style={{ background: "white", padding: 32, borderRadius: 8, boxShadow: "0 2px 16px #0001", minWidth: 320 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Admin Dashboard</h2>
        <p>Welcome, admin! You are now logged in.</p>
      </div>
    </div>
  );
}
