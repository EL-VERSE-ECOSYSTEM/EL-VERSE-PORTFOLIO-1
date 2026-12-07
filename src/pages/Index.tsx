import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SEO from "@/components/SEO";
import Services from "@/components/Services";
import EcosystemVisualizer from "@/components/EcosystemVisualizer";
import LeadWizard from "@/components/LeadWizard";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingSupport from "@/components/FloatingSupport";
import AnimatedBackground from "@/components/AnimatedBackground";
import AnnouncementPopup from "@/components/AnnouncementPopup";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
      <SEO
        title="EL VERSE Ecosystem | Software, AI & Tech Talent in West Africa"
        description="EL VERSE is a West Africa-based technology ecosystem for software development, AI, training, talent pathways and freelance work."
        canonicalUrl="https://el-verse-connect.vercel.app/"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "name": "EL VERSE ECOSYSTEM",
              "url": "https://el-verse-connect.vercel.app/",
              "logo": "https://el-verse-connect.vercel.app/favicon.png",
              "sameAs": ["https://x.com/EVE_Connect1"],
              "description": "A West Africa-based technology ecosystem for software development, AI, training, talent pathways and freelance work."
            },
            {
              "@type": "WebSite",
              "name": "EL VERSE ECOSYSTEM",
              "url": "https://el-verse-connect.vercel.app/",
              "inLanguage": "en"
            }
          ]
        }}
      />
      <AnimatedBackground />
      <AnnouncementPopup />

      <div className="relative z-10">
        <Navigation />

        <main>
          <Hero />

          <Services />
          <EcosystemVisualizer />
          <LeadWizard />
          <About />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>

        <Footer />
        <FloatingSupport />
      </div>
    </div>
  );
};

export default Index;
