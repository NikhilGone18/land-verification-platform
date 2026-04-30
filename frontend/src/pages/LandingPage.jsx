import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, MapPinned, Shield, Star } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import SectionHeading from "../components/common/SectionHeading";
import StatCard from "../components/common/StatCard";

const featureCards = [
  {
    icon: Shield,
    title: "Registry-grade trust signals",
    text: "Combine ownership, legal, and seller history into a clear purchase recommendation."
  },
  {
    icon: MapPinned,
    title: "Coordinate-based verification",
    text: "Use direct latitude and longitude input or map selection for instant land checks."
  },
  {
    icon: Building2,
    title: "Contractor proof of work",
    text: "Review verified portfolios, real customer ratings, and execution patterns before hiring."
  },
  {
    icon: Star,
    title: "Premium decision dashboard",
    text: "Role-based insights for buyers, contractors, and admins with a polished operating surface."
  }
];

const LandingPage = () => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const imageScale = useTransform(scrollY, [0, 500], [1, 1.12]);

  return (
    <PageShell>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div style={{ y: heroY }} className="relative z-10">
            <span className="inline-flex rounded-full border border-copper/20 bg-copper/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-copper">
              Land Intelligence + Contractor Reputation
            </span>
            <h1 className="mt-8 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Safer land purchases and more trustworthy construction decisions.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              LandGuard gives buyers title clarity, legal risk signals, and contractor credibility in one premium verification platform.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/land-verification" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white dark:bg-white dark:text-ink">
                Verify Land <ArrowRight size={16} />
              </Link>
              <Link to="/contractors" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-4 text-sm font-semibold dark:border-white/10">
                Explore Contractors
              </Link>
            </div>
          </motion.div>

          <motion.div style={{ scale: imageScale }} className="relative">
            <div className="absolute -left-12 top-10 h-36 w-36 rounded-full bg-copper/20 blur-3xl" />
            <div className="absolute -right-8 bottom-8 h-48 w-48 rounded-full bg-moss/20 blur-3xl" />
            <div className="card-surface relative overflow-hidden p-5">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
                alt="Architecture and city planning"
                className="h-[540px] w-full rounded-[28px] object-cover"
              />
              <div className="absolute inset-x-10 bottom-10 rounded-[28px] border border-white/30 bg-white/65 p-6 backdrop-blur-lg dark:border-white/10 dark:bg-night/65">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-copper">Live intelligence</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <StatCard label="Trust Score" value={91} />
                  <StatCard label="Verified Contractors" value={260} />
                  <StatCard label="Disputes Flagged" value={18} accent="text-copper" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Platform"
            title={<span>Built for property decisions that cannot afford blind spots.</span>}
            description="From legal exposure to construction delivery quality, every step is surfaced with structured evidence and experience-backed context."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card-surface p-6"
              >
                <feature.icon className="text-moss dark:text-amber-300" size={24} />
                <h3 className="mt-5 font-display text-2xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-2">
          <div className="card-surface p-8">
            <SectionHeading
              eyebrow="Land Verification"
              title="Know title history, legal status, and seller confidence before you commit."
              description="Coordinate-led verification distills registry signals into clear purchasing guidance with risk scoring and transaction visibility."
            />
          </div>
          <div className="card-surface p-8">
            <SectionHeading
              eyebrow="Construction Reputation"
              title="Choose contractors based on real outcomes, not marketing claims."
              description="Structured reviews, image-backed project evidence, and portfolio history make contractor evaluation materially stronger."
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default LandingPage;
