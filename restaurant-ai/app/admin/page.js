// app/admin/page.js
"use client";
import { useState } from "react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, action: "login" })
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Login failed");
    } else {
      setSuccess(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("admin-auth", "true");
      }
      // Redirect to admin dashboard
      window.location.href = "/admin/dashboard";
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-950">
      <form onSubmit={handleLogin} className="bg-stone-900 p-8 rounded-xl shadow-xl w-full max-w-xs flex flex-col gap-4">
        <h2 className="text-xl font-bold text-center mb-2" style={{ color: "var(--accent)" }}>Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="p-2 rounded bg-stone-800 text-stone-200"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="p-2 rounded bg-stone-800 text-stone-200"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        {error && <div className="text-red-400 text-xs text-center">{error}</div>}
        {success && <div className="text-green-400 text-xs text-center">Login successful!</div>}
        <button type="submit" className="bg-accent text-stone-950 font-bold py-2 rounded mt-2 hover:opacity-90 transition">Login</button>
      </form>
    </div>
  );
}
