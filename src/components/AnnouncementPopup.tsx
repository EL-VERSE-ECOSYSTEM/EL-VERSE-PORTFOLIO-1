import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import deRideCampaign from "@/assets/f1630199-3050-4ffd-8d48-18113cb0665b_1794927085562_3133731021609066201.webp";

const AnnouncementPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg overflow-hidden border-border/70 bg-card p-0 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
            <img
              src={deRideCampaign}
              alt="DE RIDE APP campaign artwork"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
              <Sparkles aria-hidden="true" className="h-4 w-4 text-teal-300" />
              <span className="text-sm font-semibold">A season of new journeys</span>
            </div>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <DialogHeader className="space-y-3 text-left">
              <Badge className="w-fit border-0 bg-primary/10 px-3 py-1 text-primary hover:bg-primary/10">
                Christmas &amp; New Year campaign
              </Badge>
              <DialogTitle className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                DE RIDE APP wants to know you.
              </DialogTitle>
              <DialogDescription className="text-base leading-relaxed">
                Merry Christmas and a Happy New Year 2027. Follow our official X
                account to meet DE RIDE APP and join the conversation.
              </DialogDescription>
            </DialogHeader>

            <a
              href="https://x.com/EVE_Connect1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-center font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Visit our official X account
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default AnnouncementPopup;
