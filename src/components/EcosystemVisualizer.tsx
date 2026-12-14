import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  GraduationCap,
  Users,
  Network,
  Code2,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Zap,
  Briefcase,
  Layers,
  HelpCircle
} from "lucide-react";

interface PipelineStep {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  textColor: string;
  bgLight: string;
  metrics: string;
}

const EcosystemVisualizer = () => {
  const [activeTab, setActiveTab] = useState<"talent" | "enterprise">("talent");
  const [selectedStep, setSelectedStep] = useState<string>("elites");
  const reduceMotion = useReducedMotion();

  const talentSteps: PipelineStep[] = [
    {
      id: "elites",
      title: "1. ELITES",
      subtitle: "Technology training",
      desc: "Build software skills through guided learning, practical work and mentor support.",
      icon: GraduationCap,
      color: "from-primary to-accent",
      textColor: "text-primary",
      bgLight: "bg-primary/10",
      metrics: "Training and mentorship"
    },
    {
      id: "el_access",
      title: "2. EL ACCESS",
      subtitle: "Internship pathways",
      desc: "Connect with internship and early-career opportunities through the EL VERSE network.",
      icon: Users,
      color: "from-accent to-primary",
      textColor: "text-accent",
      bgLight: "bg-accent/10",
      metrics: "Career experience"
    },
    {
      id: "el_space",
      title: "3. EL SPACE",
      subtitle: "Freelance projects",
      desc: "Find freelance work and collaborate with clients using your technology skills.",
      icon: Network,
      color: "from-primary to-accent",
      textColor: "text-primary",
      bgLight: "bg-primary/10",
      metrics: "Independent work"
    },
    {
      id: "el_coders",
      title: "4. EL CODERS",
      subtitle: "Full Development Hub",
      desc: "Plan, design and build web, mobile and business software for clients.",
      icon: Code2,
      color: "from-accent to-primary",
      textColor: "text-accent",
      bgLight: "bg-accent/10",
      metrics: "Product delivery"
    },
    {
      id: "nexel",
      title: "5. NEXEL",
      subtitle: "Social media app",
      desc: "NEXEL is EL VERSE's social media app, launching in 2027.",
      icon: MessageSquare,
      color: "from-primary to-accent",
      textColor: "text-primary",
      bgLight: "bg-primary/10",
      metrics: "Launching in 2027"
    }
  ];

  const enterpriseSteps: PipelineStep[] = [
    {
      id: "el_coders",
      title: "1. EL CODERS",
      subtitle: "Software product development",
      desc: "Define product goals, then scope, design and build a software solution with EL CODERS.",
      icon: Code2,
      color: "from-primary to-accent",
      textColor: "text-primary",
      bgLight: "bg-primary/10",
      metrics: "Product development"
    },
    {
      id: "el_space",
      title: "2. EL SPACE",
      subtitle: "Freelance talent",
      desc: "Connect with technology professionals for freelance projects and collaboration.",
      icon: Network,
      color: "from-accent to-primary",
      textColor: "text-accent",
      bgLight: "bg-accent/10",
      metrics: "Project-based work"
    },
    {
      id: "nexel",
      title: "3. NEXEL",
      subtitle: "Social media app",
      desc: "NEXEL is EL VERSE's social media app, launching in 2027.",
      icon: MessageSquare,
      color: "from-primary to-accent",
      textColor: "text-primary",
      bgLight: "bg-primary/10",
      metrics: "Launching in 2027"
    }
  ];

  const stepsToRender = activeTab === "talent" ? talentSteps : enterpriseSteps;
  const currentStepData = stepsToRender.find((s) => s.id === selectedStep) || stepsToRender[0];

  React.useEffect(() => {
    setSelectedStep(activeTab === "talent" ? "elites" : "el_coders");
  }, [activeTab]);

  return (
    <section id="visualizer" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
            Unified Pipeline Visualizer
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase font-display">
            The <span className="bg-gradient-primary bg-clip-text text-transparent">Skills-to-Work</span> Pathway
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            See how training and talent pathways connect with software delivery and freelance work. Choose a path to view each team’s role.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-card border border-primary/15 p-1.5 rounded-2xl flex gap-2">
            <button
              type="button"
              aria-pressed={activeTab === "talent"}
              onClick={() => setActiveTab("talent")}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === "talent"
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Zap className="w-4 h-4" /> Talent/Learner Journey
            </button>
            <button
              type="button"
              aria-pressed={activeTab === "enterprise"}
              onClick={() => setActiveTab("enterprise")}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === "enterprise"
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase className="w-4 h-4" /> Enterprise/Client Journey
            </button>
          </div>
        </div>

        {/* Pipeline Map & Detail Panel */}
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">

          {/* Timeline Map Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-4 pl-2">
              Pipeline Progression
            </h3>
            <div className="relative pl-6 space-y-6">
              {/* Timeline continuous vertical line */}
              <div className="absolute left-10 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary/30 via-accent/30 to-primary/5 pointer-events-none" />

              {stepsToRender.map((step) => {
                const IconComponent = step.icon;
                const isSelected = selectedStep === step.id;
                return (
                  <motion.button
                    key={step.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls="pathway-step-details"
                    whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                    onClick={() => setSelectedStep(step.id)}
                    className={`relative flex w-full items-center gap-6 p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-lg shadow-primary/5"
                        : "border-primary/5 bg-card/40 hover:border-primary/20"
                    }`}
                  >
                    {/* Icon Container */}
                    <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? `bg-gradient-to-r ${step.color} text-primary-foreground` : "bg-card border border-primary/20 text-muted-foreground"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {/* Step info */}
                    <div className="text-left flex-1">
                      <h4 className={`text-sm font-black uppercase tracking-wide transition-colors ${
                        isSelected ? "text-primary" : "text-foreground"
                      }`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-muted-foreground font-semibold">
                        {step.subtitle}
                      </p>
                    </div>

                    {/* Arrow Right Indicator */}
                    {isSelected && (
                      <motion.div
                        layoutId="activeArrow"
                        className="text-primary mr-2"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      >
                        <ArrowRight className="w-5 h-5 animate-pulse" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Showcase Panel Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStepData.id}
                id="pathway-step-details"
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -15 }}
                transition={{ duration: reduceMotion ? 0 : 0.4 }}
                aria-live="polite"
                aria-atomic="true"
              >
                <Card className={`relative overflow-hidden border-primary/10 bg-gradient-to-br ${currentStepData.bgLight} to-background backdrop-blur-2xl rounded-[2.5rem]`}>
                  <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${currentStepData.color}`} />

                  <CardContent className="p-8 md:p-12 space-y-8">
                    {/* Icon + Title Header */}
                    <div className="flex items-center gap-6">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-background shadow-xl border border-primary/10`}>
                        {React.createElement(currentStepData.icon, { className: `w-8 h-8 ${currentStepData.textColor}` })}
                      </div>
                      <div className="text-left">
                        <Badge className="bg-primary/10 text-primary uppercase font-bold tracking-wider mb-1.5">
                          Ecosystem Arm Node
                        </Badge>
                        <h3 className="text-3xl font-black uppercase tracking-tight text-foreground">
                          {currentStepData.title.split(". ")[1]}
                        </h3>
                      </div>
                    </div>

                    {/* Description Block */}
                    <p className="text-muted-foreground text-lg leading-relaxed text-left font-medium">
                      {currentStepData.desc}
                    </p>

                    {/* Core metrics / Highlight */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-background/80 p-5 rounded-2xl border border-primary/10 text-left space-y-1 shadow-sm">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">Performance Metric</span>
                        <div className="text-sm font-black text-foreground flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-primary" />
                          {currentStepData.metrics}
                        </div>
                      </div>
                      <div className="bg-background/80 p-5 rounded-2xl border border-primary/10 text-left space-y-1 shadow-sm">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">Interconnectivity</span>
                        <div className="text-sm font-black text-foreground flex items-center gap-2">
                          <Layers className="w-4 h-4 text-primary" />
                          Fully Integrated Node
                        </div>
                      </div>
                    </div>

                    {/* Bottom Unified CTA Link */}
                    <div className="pt-4 border-t border-primary/5 flex items-center justify-between text-left">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wide text-foreground">How this helps conversion</h4>
                        <p className="text-xs text-muted-foreground font-semibold">Every node is directly tied to the primary skills-to-income pipeline</p>
                      </div>
                      <button
                        onClick={() => {
                          document.getElementById('wizard')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="h-12 px-5 bg-card hover:bg-primary/5 text-primary border border-primary/20 font-bold uppercase text-xs tracking-wider rounded-xl transition-all duration-300"
                      >
                        Launch Orbit Wizard
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default EcosystemVisualizer;
