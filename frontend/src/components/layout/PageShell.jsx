import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PageShell = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:28px_28px] opacity-20" />
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};

export default PageShell;
