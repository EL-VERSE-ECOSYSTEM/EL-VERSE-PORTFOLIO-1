import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="hero-ambient absolute inset-0 z-0"
      />
      <div className="absolute inset-0 bg-gradient-hero z-[1]" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center mb-8"
        >
          <div className="mb-6">
            <AnimatedLogo size="lg" />
          </div>
          <h1 className="hero-gradient-text text-5xl sm:text-6xl md:text-7xl font-black font-display bg-gradient-primary bg-clip-text text-transparent tracking-tighter leading-[0.98] mb-4">
            Software and technology talent in West Africa
          </h1>
        </motion.div>
        
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-foreground mb-5 max-w-4xl mx-auto font-semibold tracking-tight"
        >
          EL VERSE builds digital products and connects people to technology work.
        </motion.p>
        
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base md:text-lg text-foreground/90 mb-4 max-w-4xl mx-auto leading-relaxed font-medium"
        >
          Pioneering the future of African technology innovation through enterprise excellence,
          elite talent networks, and revolutionary digital ecosystems.
        </motion.p>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          EL VERSE ECOSYSTEM reaches beyond software: enterprise technology, AI and research,
          product innovation, learning, talent networks, career pathways, freelance work and
          communities all have a place here.
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Button
            size="lg"
            className="h-14 px-8 text-base bg-gradient-primary hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-xl shadow-primary/15 font-bold group"
            onClick={() => {
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See our services <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 px-8 text-base border-primary/40 hover:bg-primary/10 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 font-semibold backdrop-blur-sm"
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            About EL VERSE
          </Button>
        </motion.div>
        
        {/* Animated Badge Pill */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="inline-flex items-center gap-2 bg-card/70 border border-primary/20 backdrop-blur-md px-4 py-2 rounded-full mb-7 text-sm font-semibold text-foreground shadow-lg"
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
          West Africa-based and working remotely
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto p-6 md:p-8 rounded-[1.75rem] bg-card/55 backdrop-blur-xl border border-primary/15 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black bg-gradient-primary bg-clip-text text-transparent mb-2">70+</div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground">Technology professionals</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black bg-gradient-primary bg-clip-text text-transparent mb-2">5</div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground">Connected services</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black bg-gradient-primary bg-clip-text text-transparent mb-2">2020</div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground">Founded</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-primary bg-clip-text text-transparent mb-2">100%</div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground">Customer / staff satisfaction</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 opacity-50 md:flex"
      >
        <span className="text-xs font-medium">More about EL VERSE</span>
        <ChevronDown aria-hidden="true" className="w-5 h-5" />
      </motion.div>
    </section>
  );
};

export default Hero;
