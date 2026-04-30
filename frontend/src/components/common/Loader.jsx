import { motion } from "framer-motion";

const Loader = ({ label = "Loading" }) => {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-300">
      <div className="flex gap-1">
        {[0, 1, 2].map((item) => (
          <motion.span
            key={item}
            className="h-2.5 w-2.5 rounded-full bg-moss dark:bg-amber-400"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 0.9, delay: item * 0.12 }}
          />
        ))}
      </div>
      <span>{label}</span>
    </div>
  );
};

export default Loader;
