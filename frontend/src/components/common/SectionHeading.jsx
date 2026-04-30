import { motion } from "framer-motion";

const SectionHeading = ({ eyebrow, title, description, align = "left" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow ? <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-copper">{eyebrow}</p> : null}
      <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">{description}</p> : null}
    </motion.div>
  );
};

export default SectionHeading;
