import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import PageShell from "../components/layout/PageShell";
import { useAuth } from "../context/AuthContext";

const AuthPage = () => {
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      toast.success(mode === "login" ? "Welcome back" : "Account created");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <PageShell>
      <section className="section-shell flex min-h-[calc(100vh-160px)] items-center justify-center py-16">
        <div className="card-surface w-full max-w-xl p-6 sm:p-8">
          <div className="flex rounded-full bg-slate-100 p-1 dark:bg-white/5">
            <button type="button" onClick={() => setMode("login")} className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold ${mode === "login" ? "bg-white shadow dark:bg-white/10" : ""}`}>Login</button>
            <button type="button" onClick={() => setMode("register")} className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold ${mode === "register" ? "bg-white shadow dark:bg-white/10" : ""}`}>Register</button>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {mode === "register" ? <input placeholder="Full name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" /> : null}
            <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
            <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
            {mode === "register" ? (
              <select value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <option value="buyer">Buyer</option>
                <option value="contractor">Contractor</option>
                <option value="admin">Admin</option>
              </select>
            ) : null}
            <button disabled={loading} className="w-full rounded-2xl bg-ink px-5 py-4 text-sm font-semibold text-white disabled:opacity-60 dark:bg-white dark:text-ink">
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
            </button>
          </form>

          <div className="mt-8 rounded-2xl bg-slate-100 p-4 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
            Demo accounts after seeding: `admin@landguard.com`, `buyer@landguard.com`, `contractor@landguard.com` with password `Password123!`.
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default AuthPage;
