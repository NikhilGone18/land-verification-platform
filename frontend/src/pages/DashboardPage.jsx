import { Link } from "react-router-dom";
import PageShell from "../components/layout/PageShell";
import SectionHeading from "../components/common/SectionHeading";
import { useAuth } from "../context/AuthContext";

const buyerCards = [
  { title: "Run land verification", text: "Check title history, legal exposure, and seller trust in one report.", link: "/land-verification" },
  { title: "Find trusted contractors", text: "Shortlist builders using proof-backed reputation data.", link: "/contractors" }
];

const contractorCards = [
  { title: "Review your reputation", text: "Monitor portfolio strength, feedback quality, and market perception.", link: "/contractors" },
  { title: "Add project proof", text: "Expand your visible portfolio with before/after execution evidence.", link: "/contractors" }
];

const adminCards = [
  { title: "Oversee platform trust", text: "Monitor user roles, dispute trends, and contractor quality signals.", link: "/land-verification" },
  { title: "Audit ecosystem data", text: "Review how buyer and contractor intelligence is performing across the platform.", link: "/contractors" }
];

const cardMap = {
  buyer: buyerCards,
  contractor: contractorCards,
  admin: adminCards
};

const DashboardPage = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <PageShell>
      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Dashboard"
          title={isAuthenticated ? `Welcome, ${user.name}` : "Your control surface"}
          description={isAuthenticated ? `Signed in as ${user.role}. This dashboard adapts to your role and directs you into the highest-value workflows.` : "Sign in to access your role-based dashboard and secured workflows."}
        />

        {!isAuthenticated ? (
          <div className="card-surface mt-10 p-8">
            <p className="text-slate-600 dark:text-slate-300">You are not signed in. Use the authentication page to access buyer, contractor, or admin tools.</p>
            <Link to="/auth" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink">Go to Auth</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {cardMap[user.role]?.map((item) => (
              <div key={item.title} className="card-surface p-8">
                <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
                <Link to={item.link} className="mt-6 inline-flex rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold dark:border-white/10">Open</Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
};

export default DashboardPage;
