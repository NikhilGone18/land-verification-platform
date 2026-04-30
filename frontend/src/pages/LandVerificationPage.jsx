import { Suspense, lazy, useState } from "react";
import toast from "react-hot-toast";
import { AlertTriangle, BadgeCheck, ShieldAlert } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import SectionHeading from "../components/common/SectionHeading";
import Loader from "../components/common/Loader";
import api from "../api/client";
import { formatCurrency, formatDate } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

const MapPicker = lazy(() => import("../components/land/MapPicker"));
const LandCharts = lazy(() => import("../components/land/LandCharts"));

const LandVerificationPage = () => {
  const { isAuthenticated } = useAuth();
  const [coordinates, setCoordinates] = useState({ latitude: 28.6139, longitude: 77.209 });
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isAuthenticated) {
      toast.error("Sign in to run land verification.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/land/verify", coordinates);
      setReport(data);
      toast.success("Land report generated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to verify land");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Land Verification"
          title="Verify land ownership, legal standing, and seller reliability."
          description="Enter coordinates or click on the map to generate a land risk report with ownership history, transaction records, and purchase safety guidance."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="card-surface p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold">
                  <span>Latitude</span>
                  <input
                    type="number"
                    step="0.0001"
                    value={coordinates.latitude}
                    onChange={(e) => setCoordinates((prev) => ({ ...prev, latitude: e.target.value }))}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-moss dark:border-white/10 dark:bg-white/5"
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold">
                  <span>Longitude</span>
                  <input
                    type="number"
                    step="0.0001"
                    value={coordinates.longitude}
                    onChange={(e) => setCoordinates((prev) => ({ ...prev, longitude: e.target.value }))}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-moss dark:border-white/10 dark:bg-white/5"
                  />
                </label>
              </div>
              <Suspense fallback={<Loader label="Loading map" />}>
                <MapPicker coordinates={coordinates} onSelect={setCoordinates} />
              </Suspense>
              <button type="submit" className="w-full rounded-2xl bg-ink px-5 py-4 text-sm font-semibold text-white dark:bg-white dark:text-ink">
                Generate Verification Report
              </button>
            </form>
          </div>

          <div className="space-y-6">
            {loading ? (
              <div className="card-surface flex min-h-[280px] items-center justify-center p-8">
                <Loader label="Analyzing title, legal, and seller records" />
              </div>
            ) : null}

            {!loading && report ? (
              <>
                <div className="card-surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-copper">Verification Verdict</p>
                      <h3 className="mt-3 font-display text-3xl font-bold">{report.risk.verdict}</h3>
                      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{report.risk.recommendation}</p>
                    </div>
                    <div className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold ${report.legalStatus === "clear" ? "bg-moss/10 text-moss dark:bg-emerald-400/10 dark:text-emerald-300" : "bg-red-500/10 text-red-600 dark:text-red-300"}`}>
                      {report.legalStatus === "clear" ? <BadgeCheck size={18} /> : <ShieldAlert size={18} />}
                      {report.legalStatus}
                    </div>
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Trust Score</p><p className="mt-2 font-display text-3xl font-bold">{report.trustScore}</p></div>
                    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Owner</p><p className="mt-2 font-semibold">{report.ownership.ownerName}</p></div>
                    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Area</p><p className="mt-2 font-semibold">{report.ownership.areaSqFt} sq ft</p></div>
                    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Zoning</p><p className="mt-2 font-semibold">{report.zoning}</p></div>
                  </div>
                </div>

                <Suspense fallback={<div className="card-surface p-6"><Loader label="Loading analytics" /></div>}>
                  <LandCharts report={report} />
                </Suspense>

                <div className="card-surface p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold">Transaction History</h3>
                  <div className="mt-6 space-y-4">
                    {report.transactions.map((item) => (
                      <div key={`${item.date}-${item.type}`} className="rounded-2xl border border-slate-200/80 p-4 dark:border-white/10">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-semibold">{item.type}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{item.parties}</p>
                          </div>
                          <div className="text-right text-sm">
                            <p>{formatDate(item.date)}</p>
                            <p className="font-semibold">{formatCurrency(item.amount)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {report.disputeNotes?.length ? (
                  <div className="card-surface p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="text-copper" />
                      <h3 className="font-display text-2xl font-bold">Legal Notes</h3>
                    </div>
                    <ul className="mt-5 space-y-3 text-slate-600 dark:text-slate-300">
                      {report.disputeNotes.map((note) => (
                        <li key={note} className="rounded-2xl bg-slate-100 px-4 py-3 dark:bg-white/5">{note}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default LandVerificationPage;
