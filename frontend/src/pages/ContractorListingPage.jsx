import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageShell from "../components/layout/PageShell";
import SectionHeading from "../components/common/SectionHeading";
import Loader from "../components/common/Loader";
import ContractorCard from "../components/contractors/ContractorCard";
import api from "../api/client";

const ContractorListingPage = () => {
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", specialty: "", location: "", sort: "top_rated" });

  useEffect(() => {
    const fetchContractors = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/contractor", { params: filters });
        setContractors(data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load contractors");
      } finally {
        setLoading(false);
      }
    };

    fetchContractors();
  }, [filters]);

  return (
    <PageShell>
      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Construction Reputation"
          title="Hire with evidence, not guesswork."
          description="Search contractors by specialty, location, and delivery reputation. Explore portfolios backed by real review history and visual proof."
        />

        <div className="card-surface mt-10 grid gap-4 p-5 lg:grid-cols-4">
          <input placeholder="Search company or city" value={filters.search} onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
          <input placeholder="Specialty" value={filters.specialty} onChange={(e) => setFilters((prev) => ({ ...prev, specialty: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
          <input placeholder="Location" value={filters.location} onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
          <select value={filters.sort} onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5">
            <option value="top_rated">Top rated</option>
            <option value="most_reviewed">Most reviewed</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        <div className="mt-10">
          {loading ? <Loader label="Fetching contractors" /> : null}
          {!loading ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {contractors.map((contractor) => (
                <ContractorCard key={contractor._id} contractor={contractor} />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
};

export default ContractorListingPage;
