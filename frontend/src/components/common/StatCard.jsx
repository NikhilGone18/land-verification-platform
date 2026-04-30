import CountUp from "react-countup";

const StatCard = ({ label, value, suffix = "", accent = "text-moss" }) => {
  return (
    <div className="card-surface p-6">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</p>
      <div className={`mt-3 font-display text-4xl font-extrabold ${accent}`}>
        <CountUp end={Number(value)} duration={2} />
        {suffix}
      </div>
    </div>
  );
};

export default StatCard;
