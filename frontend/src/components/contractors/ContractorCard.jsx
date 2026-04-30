import { Link } from "react-router-dom";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import { formatCurrency } from "../../lib/utils";

const ContractorCard = ({ contractor }) => {
  return (
    <Link to={`/contractors/${contractor._id}`} className="card-surface group block overflow-hidden p-6 transition hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold">{contractor.companyName}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{contractor.headline}</p>
        </div>
        {contractor.verified ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-moss/10 px-3 py-2 text-xs font-semibold text-moss dark:bg-amber-400/10 dark:text-amber-300">
            <BadgeCheck size={14} /> Verified
          </span>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-2"><MapPin size={16} /> {contractor.location}</span>
        <span className="inline-flex items-center gap-2"><Star size={16} className="text-amber-500" /> {contractor.ratingAverage} ({contractor.reviewCount})</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {contractor.specialties?.map((item) => (
          <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
            {item}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-5 text-sm dark:border-white/10">
        <span>Budget {formatCurrency(contractor.minBudget)} - {formatCurrency(contractor.maxBudget)}</span>
        <span className="font-semibold text-moss group-hover:translate-x-1 transition">View profile</span>
      </div>
    </Link>
  );
};

export default ContractorCard;
