import { motion, useReducedMotion } from "framer-motion";
import elVerseLogo from "@/assets/el-verse-logo-new.png";
import { getSeasonalLogo } from "@/lib/seasonalLogo";

interface AnimatedLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const AnimatedLogo = ({ className = "", size = "md" }: AnimatedLogoProps) => {
  const logo = getSeasonalLogo(elVerseLogo);
  const reduceMotion = useReducedMotion();
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40",
    xl: "w-52 h-52 md:w-72 md:h-72",
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`relative group ${sizeClasses[size]} ${className}`}
    >
      <div className="relative z-10 aspect-square overflow-hidden rounded-2xl border border-primary/25 bg-white p-1 shadow-lg shadow-primary/10" style={{ width: "100%", height: "100%" }}>
        <img src={logo} alt="EL VERSE Logo" className="h-full w-full object-contain" />
      </div>
    </motion.div>
  );
};

export default AnimatedLogo;
