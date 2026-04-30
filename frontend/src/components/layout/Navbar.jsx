import { Link, NavLink } from "react-router-dom";
import { Moon, Sun, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useDarkMode } from "../../hooks/useDarkMode";
import { useAuth } from "../../context/AuthContext";

const linkClass = ({ isActive }) =>
  `text-sm font-semibold transition ${isActive ? "text-moss dark:text-amber-300" : "text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white"}`;

const Navbar = () => {
  const { isDark, toggleDarkMode } = useDarkMode();
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-night/75"
    >
      <div className="section-shell flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-moss to-copper text-white shadow-lg">
            <ShieldCheck size={22} />
          </span>
          <div>
            <p className="font-display text-lg font-extrabold">LandGuard</p>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Trust Infrastructure</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/land-verification" className={linkClass}>Land Verification</NavLink>
          <NavLink to="/contractors" className={linkClass}>Contractors</NavLink>
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="hidden rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink sm:inline-flex">
                {user?.name?.split(" ")[0] || "Account"}
              </Link>
              <button type="button" onClick={logout} className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold dark:border-white/10">
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
