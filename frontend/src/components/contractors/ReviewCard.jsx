import { Star } from "lucide-react";

const ReviewCard = ({ review }) => {
  return (
    <div className="card-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-display text-xl font-bold">{review.title}</h4>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">by {review.reviewerName} • {review.projectType}</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
          <Star size={15} className="fill-current" /> {review.rating}
        </div>
      </div>
      <p className="mt-4 text-slate-600 dark:text-slate-300">{review.comment}</p>
      {review.images?.length ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {review.images.map((image) => (
            <img key={image} src={image} alt={review.title} className="h-48 w-full rounded-2xl object-cover transition duration-500 hover:scale-[1.03]" />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ReviewCard;
