import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import Loader from "../components/common/Loader";
import ReviewCard from "../components/contractors/ReviewCard";
import api from "../api/client";
import { formatCurrency } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

const initialReview = { rating: 5, title: "", comment: "", projectType: "Residential", images: "" };

const ContractorProfilePage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [contractor, setContractor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState(initialReview);
  const [submitting, setSubmitting] = useState(false);

  const fetchContractor = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/contractor/${id}`);
      setContractor(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load contractor");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContractor();
  }, [id]);

  const submitReview = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/contractor/${id}/reviews`, {
        ...reviewForm,
        images: reviewForm.images ? reviewForm.images.split(",").map((item) => item.trim()).filter(Boolean) : []
      });
      setReviewForm(initialReview);
      toast.success("Review submitted");
      fetchContractor();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="section-shell py-16 sm:py-20">
        {loading ? <Loader label="Loading contractor profile" /> : null}
        {!loading && contractor ? (
          <div className="space-y-8">
            <div className="card-surface overflow-hidden p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="font-display text-4xl font-extrabold">{contractor.companyName}</h1>
                    {contractor.verified ? <span className="inline-flex items-center gap-2 rounded-full bg-moss/10 px-3 py-2 text-xs font-semibold text-moss dark:bg-amber-400/10 dark:text-amber-300"><BadgeCheck size={14} /> Verified</span> : null}
                  </div>
                  <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{contractor.headline}</p>
                  <p className="mt-6 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">{contractor.bio}</p>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-2"><MapPin size={16} /> {contractor.location}</span>
                    <span className="inline-flex items-center gap-2"><Star size={16} className="text-amber-500" /> {contractor.ratingAverage} rating</span>
                    <span>{contractor.completedProjects} completed projects</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {contractor.specialties.map((specialty) => (
                      <span key={specialty} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold dark:bg-white/10">{specialty}</span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[28px] bg-slate-100 p-5 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Experience</p><p className="mt-2 font-display text-4xl font-bold">{contractor.yearsExperience}y</p></div>
                  <div className="rounded-[28px] bg-slate-100 p-5 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Reviews</p><p className="mt-2 font-display text-4xl font-bold">{contractor.reviewCount}</p></div>
                  <div className="rounded-[28px] bg-slate-100 p-5 dark:bg-white/5 sm:col-span-2"><p className="text-xs uppercase tracking-[0.22em] text-slate-500">Budget Range</p><p className="mt-2 font-semibold">{formatCurrency(contractor.minBudget)} - {formatCurrency(contractor.maxBudget)}</p></div>
                </div>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="card-surface p-6 sm:p-8">
                <h2 className="font-display text-3xl font-bold">Portfolio</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {contractor.portfolio.map((item) => (
                    <div key={`${item.imageUrl}-${item.caption}`} className="overflow-hidden rounded-[28px]">
                      <img src={item.imageUrl} alt={item.caption} className="h-72 w-full object-cover transition duration-700 hover:scale-110" />
                      <div className="mt-3 px-1">
                        <p className="font-semibold">{item.caption}</p>
                        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-surface p-6 sm:p-8">
                <h2 className="font-display text-3xl font-bold">Leave a Review</h2>
                {user?.role !== "buyer" && user?.role !== "admin" ? <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Buyer or admin account required to post a review.</p> : null}
                <form onSubmit={submitReview} className="mt-6 space-y-4">
                  <input placeholder="Review title" value={reviewForm.title} onChange={(e) => setReviewForm((prev) => ({ ...prev, title: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
                  <textarea placeholder="Tell future clients about the work quality" rows="5" value={reviewForm.comment} onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input type="number" min="1" max="5" step="0.5" value={reviewForm.rating} onChange={(e) => setReviewForm((prev) => ({ ...prev, rating: Number(e.target.value) }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
                    <input placeholder="Project type" value={reviewForm.projectType} onChange={(e) => setReviewForm((prev) => ({ ...prev, projectType: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
                  </div>
                  <input placeholder="Image URLs, comma separated" value={reviewForm.images} onChange={(e) => setReviewForm((prev) => ({ ...prev, images: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" />
                  <button disabled={submitting || (user?.role !== "buyer" && user?.role !== "admin")} className="w-full rounded-2xl bg-ink px-5 py-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-ink">
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="font-display text-3xl font-bold">Client Reviews</h2>
              {contractor.reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </PageShell>
  );
};

export default ContractorProfilePage;
