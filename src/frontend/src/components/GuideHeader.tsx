import { SidebarNav } from "@/components/SidebarNav";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CRYPTO_STEPS } from "@/data/cryptoSteps";
import { cn } from "@/lib/utils";
import { Menu, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface GuideHeaderProps {
  completedCount: number;
  totalSteps: number;
  currentStepId: number;
  completedSteps: Set<number>;
  onSelectStep: (stepId: number) => void;
  mobileSheetOpen: boolean;
  setMobileSheetOpen: (open: boolean) => void;
}

export function GuideHeader({
  completedCount,
  totalSteps,
  currentStepId,
  completedSteps,
  onSelectStep,
  mobileSheetOpen,
  setMobileSheetOpen,
}: GuideHeaderProps) {
  const progressPct = (completedCount / totalSteps) * 100;
  const currentStep = CRYPTO_STEPS.find((s) => s.id === currentStepId);

  return (
    <header className="header-gradient sticky top-0 z-50 border-b border-border/60 backdrop-blur-sm">
      <div className="px-4 md:px-6 h-14 flex items-center gap-4">
        {/* Mobile menu trigger */}
        <div className="flex md:hidden">
          <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
                data-ocid="nav.open_modal_button"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 p-0 bg-sidebar border-border"
              data-ocid="nav.sheet"
            >
              <SheetHeader className="px-4 pt-5 pb-3 border-b border-border">
                <SheetTitle className="font-heading text-sm font-semibold text-foreground/80">
                  Course Navigation
                </SheetTitle>
              </SheetHeader>
              <SidebarNav
                currentStepId={currentStepId}
                completedSteps={completedSteps}
                onSelectStep={(id) => {
                  onSelectStep(id);
                  setMobileSheetOpen(false);
                }}
              />
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/15 border border-primary/30">
            <TrendingUp className="h-4 w-4 text-gold" />
          </div>
          <div className="hidden sm:block">
            <span className="font-display text-sm font-bold text-foreground tracking-tight">
              Crypto Trading Guide
            </span>
          </div>
          <div className="block sm:hidden">
            <span className="font-display text-sm font-bold text-foreground tracking-tight">
              CTG
            </span>
          </div>
        </div>

        {/* Subtitle — hide on small screens */}
        <div className="hidden lg:block">
          <span className="font-body text-xs text-muted-foreground">
            From Zero to Confident Trader
          </span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Progress section */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end gap-0.5">
            <span className="font-heading text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
              Progress
            </span>
            <span className="font-mono text-xs text-gold-bright font-bold">
              {completedCount}/{totalSteps} steps
            </span>
          </div>
          <div
            data-ocid="progress.bar"
            className="relative w-24 sm:w-32 md:w-40"
          >
            <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
              <motion.div
                className="h-full rounded-full progress-gradient"
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            {progressPct === 100 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -right-1 -top-1 w-3.5 h-3.5 bg-primary rounded-full glow-gold"
              />
            )}
          </div>
          <span className="hidden md:block font-mono text-xs text-muted-foreground">
            {Math.round(progressPct)}%
          </span>
        </div>
      </div>

      {/* Mobile current step indicator */}
      {currentStep && (
        <div className="md:hidden px-4 pb-2 flex items-center gap-2">
          <span className="font-mono text-[10px] text-muted-foreground">
            Step {CRYPTO_STEPS.findIndex((s) => s.id === currentStepId) + 1}/
            {totalSteps}
          </span>
          <span className="text-[10px] text-foreground/60 truncate">
            {currentStep.title}
          </span>
        </div>
      )}
    </header>
  );
}
