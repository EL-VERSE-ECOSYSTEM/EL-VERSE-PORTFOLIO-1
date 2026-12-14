import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Heart, Code2, Rocket } from "lucide-react";
import elVerseLogo from "@/assets/el-verse-logo.png";
import { getSeasonalLogo } from "@/lib/seasonalLogo";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import React from "react";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Footer = () => {
  const bigBrandRef = useRef<HTMLDivElement>(null);
  const bigBrandInView = useInView(bigBrandRef, { once: true, amount: 0.45 });
  const currentYear = new Date().getFullYear();
  const logo = getSeasonalLogo(elVerseLogo);

  const [formState, setFormState] = React.useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const logoUrl = new URL(logo, window.location.origin).href;
  const requestDetails = [
    "App request for EL VERSE ECOSYSTEM",
    "",
    `Full name: ${formState.fullName}`,
    `Email: ${formState.email}`,
    `Phone: ${formState.phoneNumber}`,
    "",
    "Request details:",
    formState.message,
    "",
    `EL VERSE logo: ${logoUrl}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/2348061908715?text=${encodeURIComponent(requestDetails)}`;
  const emailUrl = `mailto:elversetechnologies@gmail.com?subject=${encodeURIComponent(
    `App request from ${formState.fullName}`
  )}&body=${encodeURIComponent(requestDetails)}`;

  return (
    <footer className="relative bg-background/50 backdrop-blur-xl border-t border-primary/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="footer-big-brand-stage" aria-hidden="false">
          <motion.div
            ref={bigBrandRef}
            role="img"
            aria-label="EL VERSE"
            className={`footer-big-brand${bigBrandInView ? " is-visible" : ""}`}
          >
            {Array.from("EL VERSE").map((letter, index) => (
              <span key={`${letter}-${index}`} className="footer-big-brand-letter">{letter === " " ? "\u00a0" : letter}</span>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 lg:gap-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <div className="flex items-center space-x-4 group">
              <div className="bg-primary/10 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-500">
                <img src={logo} alt="EL VERSE" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-3xl font-black tracking-tighter font-brand">EL VERSE ECOSYSTEM</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed font-medium">
              Architecting the digital future of Africa. We bridge global innovation with local excellence.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Software", "Training", "Innovation", "Talent"].map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-primary/5 hover:bg-primary/10 text-[10px] font-bold uppercase tracking-widest border-primary/10 px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-foreground/70">Our Universe</h4>
            <ul className="space-y-4 text-sm font-bold">
              {[
                { name: "ELCODERS", url: "https://elcoders-devs.vercel.app/", isExternal: true },
                { name: "EL ACCESS", url: "https://el-access.vercel.app/", isExternal: true },
                { name: "ELITES", url: "https://elites-onboarding.vercel.app/", isExternal: true },
                { name: "EL SPACE", url: "https://el-space.vercel.app/", isExternal: true },
                { name: "NEXEL", url: "/nexel", isExternal: false, note: "2027" },
                { name: "Insights & Blog", url: "/blog", isExternal: false }
              ].map((link) => (
                <li key={link.name}>
                  {link.isExternal ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-all flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                      {link.name} {link.note && <span className="text-[10px] opacity-50">({link.note})</span>}
                    </a>
                  ) : (
                    <Link
                      to={link.url}
                      className="text-muted-foreground hover:text-primary transition-all flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                      {link.name} {link.note && <span className="text-[10px] opacity-50">({link.note})</span>}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-foreground/70">Connect</h4>
            <ul className="space-y-4 text-sm font-bold">
              {[
                { label: "WhatsApp", val: "+234 806 190 8715", href: "https://wa.link/4cwtqf" },
                { label: "Email", val: "elversetechnologies@gmail.com", href: "mailto:elversetechnologies@gmail.com" },
                { label: "X", val: "@EVE_Connect1", href: "https://x.com/EVE_Connect1" },
                { label: "Instagram", val: "el_verse1", href: "https://instagram.com/el_verse1" }
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors flex flex-col">
                    <span className="text-[10px] uppercase text-muted-foreground/50 tracking-widest">{item.label}</span>
                    <span>{item.val}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - App Request UI */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-primary blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden p-8 rounded-[2rem] bg-card/30 backdrop-blur-2xl border border-primary/10 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <img src={logo} alt="EL VERSE logo" className="h-8 w-8 rounded-md object-contain" />
                </div>
                <h4 className="font-black text-xl tracking-tight uppercase">
                  App Request
                </h4>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5 py-4"
                >
                  <p className="text-sm text-muted-foreground">
                    Choose where to send your request. Your details and a link to the EL VERSE logo are included.
                  </p>
                  <div className="space-y-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 w-full items-center justify-center rounded-xl bg-accent px-4 py-3 text-center text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Send request on WhatsApp
                    </a>
                    <a
                      href={emailUrl}
                      className="flex min-h-12 w-full items-center justify-center rounded-xl border border-primary/30 px-4 py-3 text-center text-sm font-bold text-foreground transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Send request by email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="w-full text-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Edit request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="relative group/input">
                      <label htmlFor="app-request-name" className="mb-1.5 block text-sm font-medium text-foreground/80">Full name</label>
                      <Input
                        type="text"
                        name="fullName"
                        id="app-request-name"
                        autoComplete="name"
                        value={formState.fullName}
                        onChange={handleInputChange}
                        className="bg-background/20 border-primary/5 focus:border-primary/30 h-12 rounded-xl transition-all duration-300"
                        required
                      />
                    </div>
                    <div className="relative group/input">
                      <label htmlFor="app-request-email" className="mb-1.5 block text-sm font-medium text-foreground/80">Email address</label>
                      <Input
                        type="email"
                        name="email"
                        id="app-request-email"
                        autoComplete="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        className="bg-background/20 border-primary/5 focus:border-primary/30 h-12 rounded-xl transition-all duration-300"
                        required
                      />
                    </div>
                    <div className="relative group/input">
                      <label htmlFor="app-request-phone" className="mb-1.5 block text-sm font-medium text-foreground/80">Phone number</label>
                      <Input
                        type="tel"
                        name="phoneNumber"
                        id="app-request-phone"
                        autoComplete="tel"
                        value={formState.phoneNumber}
                        onChange={handleInputChange}
                        className="bg-background/20 border-primary/5 focus:border-primary/30 h-12 rounded-xl transition-all duration-300"
                        required
                      />
                    </div>
                    <div className="relative group/input">
                      <label htmlFor="app-request-message" className="mb-1.5 block text-sm font-medium text-foreground/80">App request details</label>
                      <Textarea
                        name="message"
                        id="app-request-message"
                        placeholder="Briefly describe your vision..."
                        value={formState.message}
                        onChange={handleInputChange}
                        className="bg-background/20 border-primary/5 focus:border-primary/30 rounded-xl transition-all duration-300 min-h-[120px] resize-none"
                        required
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-14 bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 transform hover:scale-[1.02] active:scale-98 shadow-xl shadow-primary/20 font-black text-sm uppercase tracking-widest"
                  >
                    <span className="flex items-center gap-2">
                      Continue with request <Rocket className="w-4 h-4" />
                    </span>
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {currentYear} EL VERSE ECOSYSTEM. All rights reserved.</span>
            <div className="flex items-center gap-3 text-xs">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">
                Terms & Conditions
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> and
            <Code2 className="w-4 h-4 text-primary" /> by ELCODERS, The Development Arm, Sub Startup of EL VERSE ECOSYSTEM
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
