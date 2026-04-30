import { Link } from "react-router-dom";
import PageShell from "../components/layout/PageShell";

const NotFoundPage = () => {
  return (
    <PageShell>
      <section className="section-shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-copper">404</p>
        <h1 className="mt-4 font-display text-5xl font-extrabold">Page not found</h1>
        <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">The route you requested does not exist in this workspace.</p>
        <Link to="/" className="mt-8 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white dark:bg-white dark:text-ink">Back to home</Link>
      </section>
    </PageShell>
  );
};

export default NotFoundPage;
