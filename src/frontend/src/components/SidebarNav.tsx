import { CRYPTO_STEPS, PHASES, getPhaseSteps } from "@/data/cryptoSteps";
import { cn } from "@/lib/utils";
import { CheckCircle2, ChevronDown, Circle, PlayCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface SidebarNavProps {
  currentStepId: number;
  completedSteps: Set<number>;
  onSelectStep: (stepId: number) => void;
}

const phaseColors: Record<number, string> = {
  1: "text-gold",
  2: "text-teal",
  3: "text-gold",
  4: "text-teal",
  5: "text-gold",
};

const phaseAccents: Record<number, string> = {
  1: "border-[oklch(0.78_0.16_82)]",
  2: "border-[oklch(0.72_0.14_185)]",
  3: "border-[oklch(0.78_0.16_82)]",
  4: "border-[oklch(0.72_0.14_185)]",
  5: "border-[oklch(0.78_0.16_82)]",
};

export function SidebarNav({
  currentStepId,
  completedSteps,
  onSelectStep,
}: SidebarNavProps) {
  const [collapsedPhases, setCollapsedPhases] = useState<Set<number>>(
    new Set(),
  );

  const togglePhase = (phaseOrder: number) => {
    setCollapsedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseOrder)) {
        next.delete(phaseOrder);
      } else {
        next.add(phaseOrder);
      }
      return next;
    });
  };

  const globalIndex = (stepId: number) =>
    CRYPTO_STEPS.findIndex((s) => s.id === stepId);

  return (
    <nav className="sidebar-scroll h-full overflow-y-auto py-6 px-3 space-y-1">
      {PHASES.map((phase) => {
        const steps = getPhaseSteps(phase.name);
        const isCollapsed = collapsedPhases.has(phase.order);
        const phaseCompleted = steps.every((s) => completedSteps.has(s.id));
        const phaseActive = steps.some((s) => s.id === currentStepId);
        const colorClass = phaseColors[phase.order];
        const accentClass = phaseAccents[phase.order];

        return (
          <div
            key={phase.order}
            data-ocid={`nav.phase.panel.${phase.order}`}
            className="mb-2"
          >
            {/* Phase header */}
            <button
              type="button"
              onClick={() => togglePhase(phase.order)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg",
                "text-left transition-all duration-200",
                "hover:bg-surface-2 group",
                phaseActive && "bg-surface-2",
              )}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    phaseCompleted
                      ? "bg-primary"
                      : phaseActive
                        ? cn("bg-primary glow-gold")
                        : "bg-surface-3",
                  )}
                />
                <span
                  className={cn(
                    "font-heading text-xs font-semibold uppercase tracking-widest",
                    phaseActive || phaseCompleted
                      ? colorClass
                      : "text-muted-foreground",
                  )}
                >
                  Phase {phase.order}
                </span>
              </div>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
                  isCollapsed && "-rotate-90",
                )}
              />
            </button>

            {/* Phase name */}
            <div
              className={cn(
                "px-3 pb-1 text-[11px] font-body text-muted-foreground",
                phaseActive && "text-foreground/70",
              )}
            >
              {phase.name}
            </div>

            {/* Steps list */}
            <AnimatePresence initial={false}>
              {!isCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="relative pl-4 pr-2 py-1 space-y-0.5">
                    {/* Vertical timeline line */}
                    <div className="absolute left-[22px] top-2 bottom-2 w-px bg-surface-3" />

                    {steps.map((step) => {
                      const gIdx = globalIndex(step.id);
                      const isActive = step.id === currentStepId;
                      const isDone = completedSteps.has(step.id);

                      return (
                        <button
                          type="button"
                          key={step.id}
                          data-ocid={`nav.step.link.${gIdx + 1}`}
                          onClick={() => onSelectStep(step.id)}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 rounded-lg",
                            "text-left transition-all duration-150 group relative",
                            isActive
                              ? "bg-surface-2 text-foreground"
                              : "hover:bg-surface-2/60 text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {/* Timeline node */}
                          <div className="relative z-10 flex-shrink-0">
                            {isDone ? (
                              <CheckCircle2
                                className={cn("h-4 w-4", colorClass)}
                              />
                            ) : isActive ? (
                              <div className={cn("relative")}>
                                <PlayCircle
                                  className={cn("h-4 w-4", colorClass)}
                                />
                                <span
                                  className={cn(
                                    "absolute inset-0 rounded-full animate-ping opacity-30",
                                    phase.order % 2 === 0
                                      ? "bg-teal-400"
                                      : "bg-yellow-400",
                                  )}
                                />
                              </div>
                            ) : (
                              <Circle className="h-4 w-4 text-surface-3" />
                            )}
                          </div>

                          {/* Step title */}
                          <span
                            className={cn(
                              "text-xs font-body leading-tight",
                              isActive && "font-semibold text-foreground",
                            )}
                          >
                            {step.title}
                          </span>

                          {/* Active indicator */}
                          {isActive && (
                            <div
                              className={cn(
                                "absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-full",
                                accentClass,
                                "border-l-2",
                              )}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}
