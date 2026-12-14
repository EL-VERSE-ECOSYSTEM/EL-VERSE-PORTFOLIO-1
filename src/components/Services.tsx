import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import elcodersLogo from "@/assets/elcoders-logo.png";
import elaccessLogo from "@/assets/el-access-new.jpg";
import nexelLogo from "@/assets/nexel-new.jpg";
import elitesLogo from "@/assets/elites-new.jpg";
import elspaceLogo from "@/assets/el-space-new.jpg";

const services = [
  {
    id: "elcoders", title: "ELCODERS", category: "Software development and AI research",
    description: "Custom software for web and mobile.",
    details: "ELCODERS designs and builds digital products, business systems, automations and AI-enabled workflows. ELCODERS also conducts AI research.",
    link: "https://elcoders-devs.vercel.app/", external: true, logo: elcodersLogo,
    features: ["Web applications", "Mobile apps", "Automations", "AI research"],
  },
  {
    id: "elites", title: "ELITES", category: "Technology training",
    description: "Training and mentorship for technology careers.",
    details: "ELITES helps learners build software skills through guided study, practical work and mentor support.",
    link: "https://elites-onboarding.vercel.app/", external: true, logo: elitesLogo,
    features: ["Software training", "Project practice", "Mentorship", "Career preparation"],
  },
  {
    id: "elaccess", title: "EL ACCESS", category: "Talent pathways",
    description: "Internship and career opportunities.",
    details: "EL ACCESS connects learners and early-career technology professionals with experience and work opportunities.",
    link: "https://el-access.vercel.app/", external: true, logo: elaccessLogo,
    features: ["Internships", "Career support", "Talent access", "Professional network"],
  },
  {
    id: "elspace", title: "EL SPACE", category: "Freelance work",
    description: "Project opportunities for technology professionals.",
    details: "EL SPACE supports freelance work and collaboration between technology professionals and clients.",
    link: "https://el-space.vercel.app/", external: true, logo: elspaceLogo,
    features: ["Freelance projects", "Client collaboration", "Remote work", "Talent connections"],
  },
  {
    id: "nexel", title: "NEXEL", category: "Social media app",
    description: "Social media app launching in 2027.",
    details: "NEXEL is EL VERSE's social media app, launching in 2027.",
    link: "/nexel", external: false, logo: nexelLogo,
    features: ["Social media", "Community", "Creators", "2027 launch"],
  },
];

const ecosystemPillars = [
  { title: "Enterprise technology", description: "Software, AI-enabled workflows and digital products shaped around organizational needs." },
  { title: "Research and innovation", description: "Explore AI and emerging technology, test ideas and incubate new digital products." },
  { title: "Talent networks", description: "Connect learning and mentorship with internships, careers and freelance opportunities." },
  { title: "Connected ecosystems", description: "Bring people, ventures and organizations together to move African technology forward." },
];

const getRememberedDivision = () => {
  if (typeof window === "undefined") return services[0].id;
  try {
    const rememberedId = window.localStorage.getItem("el-verse:last-ecosystem-division");
    return services.some((service) => service.id === rememberedId) ? rememberedId! : services[0].id;
  } catch {
    return services[0].id;
  }
};

const Services = () => {
  const [selectedId, setSelectedId] = useState(getRememberedDivision);
  const reduceMotion = useReducedMotion();
  const selectedService = services.find((service) => service.id === selectedId) ?? services[0];

  const selectService = (serviceId: string) => {
    setSelectedId(serviceId);
    try {
      window.localStorage.setItem("el-verse:last-ecosystem-division", serviceId);
    } catch {
      // Keep the map interactive if browser storage is unavailable.
    }
  };

  return (
    <section id="services" className="ecosystem-section surface-light relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="ecosystem-section-glow absolute inset-0 pointer-events-none" />
      <div className="container relative z-10 mx-auto px-4">
        <header className="mx-auto mb-14 max-w-4xl text-center md:mb-20">
          <Badge className="mb-5 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">EL VERSE services</Badge>
          <h2 className="mb-6 text-4xl font-black tracking-tight md:text-6xl">An ecosystem for technology, talent and enterprise</h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            EL VERSE ECOSYSTEM is built for more than a single product or service. We connect enterprise technology,
            research and innovation with talent development, opportunity and digital product delivery across Africa.
          </p>
        </header>

        <div className="ecosystem-map-layout mx-auto grid max-w-6xl items-center gap-12 xl:grid-cols-[1.05fr_.95fr]">
          <div className="ecosystem-map-column">
            <div className="ecosystem-orbit-map" role="group" aria-label="Explore EL VERSE ecosystem divisions">
              <svg className="ecosystem-orbit-lines" viewBox="0 0 700 560" preserveAspectRatio="none" aria-hidden="true">
                <circle cx="350" cy="280" r="152" className="ecosystem-orbit-ring" />
                <path d="M350 280 L350 72 M350 280 L580 190 M350 280 L505 460 M350 280 L195 460 M350 280 L120 190" className="ecosystem-orbit-connector" />
                <circle cx="350" cy="72" r="3" className="ecosystem-orbit-point" />
                <circle cx="580" cy="190" r="3" className="ecosystem-orbit-point" />
                <circle cx="505" cy="460" r="3" className="ecosystem-orbit-point" />
                <circle cx="195" cy="460" r="3" className="ecosystem-orbit-point" />
                <circle cx="120" cy="190" r="3" className="ecosystem-orbit-point" />
              </svg>

              <div className="ecosystem-map-core" aria-label="EL VERSE ECOSYSTEM, parent identity">
                <span className="ecosystem-core-overline">One connected universe</span>
                <span className="ecosystem-core-name">EL VERSE</span>
                <span className="ecosystem-core-label">ECOSYSTEM</span>
              </div>

              {services.map((service, index) => (
                <button
                  key={service.id}
                  type="button"
                  className={`ecosystem-map-node ecosystem-map-node-${service.id}${selectedId === service.id ? " is-active" : ""}`}
                  aria-pressed={selectedId === service.id}
                  aria-controls="ecosystem-arm-details"
                  onClick={() => selectService(service.id)}
                >
                  <span className="ecosystem-node-mark"><img src={service.logo} alt="" loading="lazy" /></span>
                  <span className="ecosystem-node-copy">
                    <span className="ecosystem-node-name">{service.title}</span>
                    <span className="ecosystem-node-category">{service.category}</span>
                  </span>
                  <span className="ecosystem-node-indicator" aria-hidden="true" />
                </button>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">Select a division to explore its place in EL VERSE.</p>
          </div>

          <motion.article
            id="ecosystem-arm-details"
            key={selectedService.id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            aria-live="polite"
            aria-atomic="true"
            className="ecosystem-detail-panel"
          >
            <div className="ecosystem-detail-head">
              <img src={selectedService.logo} alt="" loading="lazy" />
              <div>
                <span className="ecosystem-detail-parent">EL VERSE ECOSYSTEM</span>
                <h3>{selectedService.title}</h3>
                <p>{selectedService.category}</p>
              </div>
            </div>
            <p className="ecosystem-detail-description">{selectedService.description}</p>
            <p className="ecosystem-detail-body">{selectedService.details}</p>
            <ul className="ecosystem-detail-features">
              {selectedService.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <Button asChild className="mt-8 h-12 px-6">
              {selectedService.external ? (
                <a href={selectedService.link} target="_blank" rel="noopener noreferrer">
                  Visit {selectedService.title} <ExternalLink aria-hidden="true" className="ml-2 h-4 w-4" />
                </a>
              ) : (
                <Link to={selectedService.link}>
                  View {selectedService.title} overview <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              )}
            </Button>
          </motion.article>
        </div>

        <div className="ecosystem-capabilities mt-20 md:mt-28" aria-label="EL VERSE ecosystem capabilities">
          {ecosystemPillars.map((pillar) => (
            <article key={pillar.title} className="ecosystem-capability">
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>

        <motion.div
          whileHover={reduceMotion ? undefined : { y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="mt-20 overflow-hidden rounded-[2rem] bg-primary p-8 md:mt-24 md:p-12"
        >
          <div className="relative z-10 text-center">
            <h3 className="mb-5 text-3xl font-bold tracking-tight text-primary-foreground md:text-5xl">Have a project in mind?</h3>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90 md:text-xl">
              Tell us what you want to build or where you want to grow. We’ll help you find the right EL VERSE team.
            </p>
            <Button asChild size="lg" variant="secondary" className="h-12 bg-white px-7 font-semibold text-slate-950 hover:bg-white/90">
              <a href="#contact">Contact EL VERSE <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" /></a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
