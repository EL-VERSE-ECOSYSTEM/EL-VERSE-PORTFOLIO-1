import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Code2, MessageSquare, Network, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";

const divisions = [
  { name: "ELCODERS", icon: Code2, position: "hero-node-coders" },
  { name: "ELITES", icon: BookOpen, position: "hero-node-elites" },
  { name: "EL ACCESS", icon: Users, position: "hero-node-access" },
  { name: "EL SPACE", icon: Network, position: "hero-node-space" },
  { name: "NEXEL", icon: MessageSquare, position: "hero-node-nexel" },
];

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div className="hero-ambient absolute inset-0 z-0" aria-hidden="true" />
      <div className="hero-grid-texture absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="absolute inset-0 z-[2] bg-gradient-hero" aria-hidden="true" />

      <div className="relative z-10 container mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-[1.08fr_.92fr] lg:gap-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="hero-copy"
        >
          <div className="hero-parent-lockup">
            <AnimatedLogo size="sm" />
            <span>EL VERSE ECOSYSTEM</span>
          </div>
          <p className="hero-original-headline">Software and technology talent in West Africa</p>
          <h1 className="hero-vision-heading">ONE ECOSYSTEM.<br /><span>INFINITE POSSIBILITIES.</span></h1>
          <p className="hero-lead">
            EL VERSE builds digital products and connects people to technology that works.
          </p>
          <p className="hero-supporting-copy">
            Pioneering the future of African technology innovation through enterprise excellence,
            elite talent networks, and revolutionary digital ecosystems.
          </p>
          <p className="hero-supporting-copy hero-supporting-copy-muted">
            Reaches beyond software: enterprise technology, AI and research,
            product innovation, learning, talent networks, career pathways, freelance work and
            communities all have a place here.
          </p>

          <div className="hero-actions">
            <Button
              size="lg"
              className="h-14 px-8 text-base font-bold shadow-xl shadow-primary/15 transition-transform hover:-translate-y-0.5"
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" })}
            >
              See our services <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 border-primary/40 px-8 text-base font-semibold backdrop-blur-sm transition-colors hover:bg-primary/10"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" })}
            >
              About EL VERSE
            </Button>
          </div>

          <div className="hero-location-pill">
            <span aria-hidden="true" />
            West Africa-based and working remotely
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="hero-universe"
          role="img"
          aria-label="EL VERSE at the center of its connected ecosystem: ELCODERS, ELITES, EL ACCESS, EL SPACE, and NEXEL."
        >
          <div className="hero-universe-rings" aria-hidden="true" />
          <div className="hero-universe-halo" aria-hidden="true" />
          <svg className="hero-universe-connections" viewBox="0 0 600 600" aria-hidden="true">
            <circle cx="300" cy="300" r="170" />
            <path d="M300 300 L300 64 M300 300 L523 226 M300 300 L438 492 M300 300 L162 492 M300 300 L77 226" />
            <circle cx="300" cy="64" r="3" /><circle cx="523" cy="226" r="3" /><circle cx="438" cy="492" r="3" /><circle cx="162" cy="492" r="3" /><circle cx="77" cy="226" r="3" />
          </svg>
          <div className="hero-universe-core" aria-hidden="true">
            <AnimatedLogo size="md" />
            <span>EL VERSE</span>
          </div>
          {divisions.map((division) => (
            <div key={division.name} className={`hero-orbit-node ${division.position}`} aria-hidden="true">
              <division.icon />
              <span>{division.name}</span>
            </div>
          ))}
          <div className="hero-universe-caption" aria-hidden="true">One connected technology ecosystem</div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="hero-stat-ribbon lg:col-span-2"
        >
          <div><strong>70+</strong><span>Technology professionals</span></div>
          <div><strong>5</strong><span>Connected services</span></div>
          <div><strong>2020</strong><span>Founded</span></div>
          <div><strong>100%</strong><span>Customer / staff satisfaction</span></div>
        </motion.div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true"><span>More about EL VERSE</span><span className="hero-scroll-line" /></div>
    </section>
  );
};

export default Hero;
