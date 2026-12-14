import { motion, useReducedMotion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Radio, ShieldCheck, Sparkles, Users, WalletCards } from "lucide-react";

const areas = [
  {
    icon: ShieldCheck,
    title: "Content Moderation & Trust/Safety",
    description: "Moderation and trust-and-safety services are part of the platform research for NEXEL.",
    items: ["Moonbounce", "Sightengine", "ActiveFence (Alice)", "WebPurify"],
  },
  {
    icon: Radio,
    title: "Live Streaming & Real-time Engagement",
    description: "Live streaming and real-time engagement platforms are part of the NEXEL technology exploration.",
    items: ["Mux", "Agora", "LiveKit"],
  },
  {
    icon: WalletCards,
    title: "Creator Monetization & Influencer Marketing",
    description: "Creator monetization and influencer marketing platforms are part of the NEXEL technology exploration.",
    items: ["Stan Store", "Fanvue", "Trenderz", "Wowzi", "Beza"],
  },
];

const ecosystem = [
  { title: "ELCODERS", description: "Custom software and AI research.", href: "/elcoders", icon: Code2 },
  { title: "ELITES", description: "Technology training and mentorship.", href: "https://elites-onboarding.vercel.app/", icon: Sparkles },
  { title: "EL ACCESS", description: "Internship and career opportunities.", href: "https://el-access.vercel.app/", icon: Users },
  { title: "EL SPACE", description: "Freelance projects for technology professionals.", href: "https://el-space.vercel.app/", icon: ArrowRight },
];

const Nexel = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SEO
        title="NEXEL — Social Media App Launching in 2027 | EL VERSE"
        description="NEXEL is EL VERSE's social media app, launching in 2027. Explore its technology areas and the wider EL VERSE ecosystem."
        canonicalUrl="https://el-verse-connect.vercel.app/nexel"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "NEXEL",
          "applicationCategory": "SocialNetworkingApplication",
          "description": "NEXEL is EL VERSE's social media app, launching in 2027.",
          "url": "https://el-verse-connect.vercel.app/nexel"
        }}
      />
      <div className="relative z-10">
        <Navigation />

        <main className="pt-28 md:pt-36">
          <section className="relative overflow-hidden border-b border-border/50 py-20 md:py-28">
            <div aria-hidden="true" className="absolute inset-0 nexel-hero-ground" />
            <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1.1fr_.9fr]">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <Badge className="mb-6 border-primary/20 bg-primary/10 px-4 py-1.5 text-primary">Social media app launching in 2027</Badge>
                <h1 className="mb-6 text-6xl font-black tracking-[-.07em] md:text-8xl">NEXEL</h1>
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                  NEXEL is EL VERSE's social media app, launching in 2027.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="h-12 px-6">
                    <a href="https://wa.link/4cwtqf" target="_blank" rel="noopener noreferrer">
                      Contact EL VERSE <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-12 px-6">
                    <a href="/#platforms">Explore the technology stack</a>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="relative mx-auto aspect-square w-full max-w-[430px]"
                aria-hidden="true"
              >
                <div className="absolute inset-[8%] rounded-full border border-primary/20" />
                <div className="absolute inset-[20%] rounded-full border border-accent/25" />
                <div className="absolute inset-[33%] rounded-full border border-primary/20" />
                <div className="absolute inset-[42%] flex items-center justify-center rounded-[2rem] border border-primary/30 bg-card shadow-[0_0_90px_-35px_hsl(var(--primary)/.65)]">
                  <span className="text-5xl font-black tracking-[-.07em] text-primary">N</span>
                </div>
                <span className="absolute left-[5%] top-[38%] h-3 w-3 rounded-full bg-accent shadow-[0_0_18px_hsl(var(--accent))]" />
                <span className="absolute right-[9%] top-[20%] h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_18px_hsl(var(--primary))]" />
                <span className="absolute bottom-[13%] right-[19%] h-2 w-2 rounded-full bg-accent" />
                <span className="absolute bottom-[27%] left-[13%] h-2 w-2 rounded-full bg-primary" />
              </motion.div>
            </div>
          </section>

          <section id="nexel-roadmap" className="py-20 md:py-28">
            <div className="container mx-auto max-w-6xl px-4">
              <div className="mb-12 max-w-2xl">
                <p className="mb-3 text-sm font-semibold text-primary">NEXEL</p>
                <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Technology areas under exploration</h2>
              </div>
              <div className="grid gap-5 lg:grid-cols-3">
                {areas.map((area, index) => (
                  <motion.div
                    key={area.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.38, delay: reduceMotion ? 0 : index * 0.07 }}
                  >
                    <Card className="h-full border-border/70 bg-card/55 transition-colors hover:border-primary/35">
                      <CardContent className="flex h-full flex-col p-6 md:p-7">
                        <area.icon className="mb-5 h-6 w-6 text-primary" aria-hidden="true" />
                        <h3 className="mb-3 text-xl font-bold tracking-tight">{area.title}</h3>
                        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
                        <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${area.title} platform options`}>
                          {area.items.map((item) => <li key={item} className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs text-foreground/80">{item}</li>)}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                These are platform options for exploration, not a list of active NEXEL integrations or official partners.
              </p>
            </div>
          </section>

          <section className="border-y border-border/50 bg-card/20 py-20 md:py-24">
            <div className="container mx-auto max-w-6xl px-4">
              <div className="mb-10 max-w-2xl">
                <p className="mb-3 text-sm font-semibold text-primary">EL VERSE ECOSYSTEM</p>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Explore the connected ecosystem</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ecosystem.map((item) => (
                  <a key={item.title} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} className="group rounded-2xl border border-border/70 bg-background/60 p-5 transition-all hover:-translate-y-1 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <item.icon className="mb-5 h-5 w-5 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    <h3 className="mb-2 font-bold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-20">
            <div className="container mx-auto max-w-6xl px-4">
              <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card/80 to-accent/5 p-7 md:flex-row md:items-center md:p-10">
                <div>
                  <h2 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">NEXEL · 2027</h2>
                  <p className="max-w-xl text-muted-foreground">NEXEL is EL VERSE's social media app, launching in 2027.</p>
                </div>
                <Button asChild size="lg" className="shrink-0">
                  <a href="https://wa.link/4cwtqf" target="_blank" rel="noopener noreferrer">Contact EL VERSE <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Nexel;
