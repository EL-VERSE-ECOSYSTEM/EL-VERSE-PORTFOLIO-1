import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

const Services = () => {
  const reduceMotion = useReducedMotion();

  const services = [
    {
      id: "elcoders",
      title: "ELCODERS",
      category: "Software development",
      description: "Custom software for web and mobile.",
      details: "ELCODERS designs and builds digital products, business systems, automations and AI-enabled workflows.",
      link: "https://elcoders-devs.vercel.app/",
      external: true,
      logo: elcodersLogo,
      features: ["Web applications", "Mobile apps", "Automations", "AI workflows"]
    },
    {
      id: "elaccess",
      title: "EL ACCESS",
      category: "Talent pathways",
      description: "Internship and career opportunities.",
      details: "EL ACCESS connects learners and early-career technology professionals with experience and work opportunities.",
      link: "https://el-access.vercel.app/",
      external: true,
      logo: elaccessLogo,
      features: ["Internships", "Career support", "Talent access", "Professional network"]
    },
    {
      id: "elites",
      title: "ELITES",
      category: "Technology training",
      description: "Training and mentorship for technology careers.",
      details: "ELITES helps learners build software skills through guided study, practical work and mentor support.",
      link: "https://elites-onboarding.vercel.app/",
      external: true,
      logo: elitesLogo,
      features: ["Software training", "Project practice", "Mentorship", "Career preparation"]
    },
    {
      id: "elspace",
      title: "EL SPACE",
      category: "Freelance work",
      description: "Project opportunities for technology professionals.",
      details: "EL SPACE supports freelance work and collaboration between technology professionals and clients.",
      link: "https://el-space.vercel.app/",
      external: true,
      logo: elspaceLogo,
      features: ["Freelance projects", "Client collaboration", "Remote work", "Talent connections"]
    },
    {
      id: "nexel",
      title: "NEXEL",
      category: "Research and community",
      description: "AI research and product incubation.",
      details: "NEXEL is EL VERSE's initiative for exploring AI, digital products and technology communities.",
      link: "/nexel",
      external: false,
      logo: nexelLogo,
      features: ["AI research", "Product incubation", "Community projects", "Technology exploration"]
    }
  ];

  const ecosystemPillars = [
    {
      title: "Enterprise technology",
      description: "Software, AI-enabled workflows and digital products shaped around organizational needs."
    },
    {
      title: "Research and innovation",
      description: "Explore AI and emerging technology, test ideas and incubate new digital products."
    },
    {
      title: "Talent networks",
      description: "Connect learning and mentorship with internships, careers and freelance opportunities."
    },
    {
      title: "Connected ecosystems",
      description: "Bring people, ventures and organizations together to move African technology forward."
    }
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <Badge className="mb-5 bg-primary/10 text-primary px-4 py-1.5 text-sm font-semibold">
            EL VERSE services
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black font-display mb-6 tracking-tight">
            An ecosystem for technology, talent and enterprise
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            EL VERSE ECOSYSTEM is built for more than a single product or service. We connect enterprise technology,
            research and innovation with talent development, opportunity and digital product delivery across Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14 md:mb-16">
          {ecosystemPillars.map((pillar) => (
            <article key={pillar.title} className="rounded-2xl border border-primary/15 bg-card/55 p-5 md:p-6">
              <h3 className="mb-2 text-lg font-bold tracking-tight">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
            </article>
          ))}
        </div>
        
        <div className="ecosystem-service-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {services.map((service) => {
            return (
              <div key={service.id}>
                <Card className="service-card group relative h-full overflow-hidden border-primary/15 bg-card/65 backdrop-blur-md hover:border-primary/45 hover:bg-card/90">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />

                  <CardHeader className="pt-7">
                    <div className="flex items-center justify-between mb-6">
                      <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-primary/15 bg-background/70 p-1.5">
                        <img
                          src={service.logo}
                          alt={`${service.title} logo`}
                          loading="lazy"
                          className="h-full w-full rounded-xl object-cover"
                        />
                      </div>
                      <Badge variant="outline" className="border-primary/20 text-muted-foreground">
                        {service.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-foreground/90 font-semibold text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-5">
                    <p className="text-muted-foreground text-base leading-relaxed">
                      {service.details}
                    </p>

                    <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4">
                      <Button asChild className="w-full py-6 bg-gradient-primary text-primary-foreground font-bold transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 group">
                        {service.external ? (
                          <a href={service.link} target="_blank" rel="noopener noreferrer">
                            Visit {service.title} <ExternalLink aria-hidden="true" className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        ) : (
                          <Link to={service.link}>
                            View {service.title} overview <ArrowRight aria-hidden="true" className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
        
        {/* Unified Ecosystem CTA */}
        <motion.div
          whileHover={reduceMotion ? undefined : { y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="mt-20 md:mt-24 p-8 md:p-12 rounded-[2rem] bg-gradient-primary relative overflow-hidden"
        >
          <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/20" />
          <div aria-hidden="true" className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/20" />
          <div className="relative z-10 text-center">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              Have a project in mind?
            </h3>
            <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Tell us what you want to build or where you want to grow. We’ll help you find the right EL VERSE team.
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg" variant="secondary" className="h-12 px-7 font-semibold bg-white text-slate-950 hover:bg-white/90">
                <a href="#contact">
                  Contact EL VERSE <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
