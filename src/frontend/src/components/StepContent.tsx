import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CRYPTO_STEPS, type CryptoStep } from "@/data/cryptoSteps";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface StepContentProps {
  step: CryptoStep;
  stepIndex: number;
  totalSteps: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

const phaseColors: Record<
  number,
  { badge: string; accent: string; glow: string }
> = {
  1: {
    badge:
      "bg-[oklch(0.78_0.16_82/0.15)] text-gold border-[oklch(0.78_0.16_82/0.3)]",
    accent: "from-[oklch(0.78_0.16_82/0.08)] to-transparent",
    glow: "shadow-[0_0_30px_oklch(0.78_0.16_82/0.15)]",
  },
  2: {
    badge:
      "bg-[oklch(0.72_0.14_185/0.15)] text-teal border-[oklch(0.72_0.14_185/0.3)]",
    accent: "from-[oklch(0.72_0.14_185/0.08)] to-transparent",
    glow: "shadow-[0_0_30px_oklch(0.72_0.14_185/0.12)]",
  },
  3: {
    badge:
      "bg-[oklch(0.78_0.16_82/0.15)] text-gold border-[oklch(0.78_0.16_82/0.3)]",
    accent: "from-[oklch(0.78_0.16_82/0.08)] to-transparent",
    glow: "shadow-[0_0_30px_oklch(0.78_0.16_82/0.15)]",
  },
  4: {
    badge:
      "bg-[oklch(0.72_0.14_185/0.15)] text-teal border-[oklch(0.72_0.14_185/0.3)]",
    accent: "from-[oklch(0.72_0.14_185/0.08)] to-transparent",
    glow: "shadow-[0_0_30px_oklch(0.72_0.14_185/0.12)]",
  },
  5: {
    badge:
      "bg-[oklch(0.78_0.16_82/0.15)] text-gold border-[oklch(0.78_0.16_82/0.3)]",
    accent: "from-[oklch(0.78_0.16_82/0.08)] to-transparent",
    glow: "shadow-[0_0_30px_oklch(0.78_0.16_82/0.15)]",
  },
};

const containerVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
      staggerChildren: 0.08,
    },
  },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function StepContent({
  step,
  stepIndex,
  totalSteps,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: StepContentProps) {
  const colors = phaseColors[step.phaseOrder];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step.id}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        data-ocid="step.content.panel"
        className="max-w-3xl mx-auto pb-16"
      >
        {/* Phase + step badge row */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 mb-6"
        >
          <Badge
            className={cn(
              "font-heading text-[10px] font-semibold uppercase tracking-widest px-3 py-1 border",
              colors.badge,
            )}
          >
            Phase {step.phaseOrder}: {step.phase}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">
            Step {stepIndex + 1} of {totalSteps}
          </span>
          {isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 text-xs font-heading font-semibold text-gold"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </motion.div>
          )}
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4"
        >
          {step.title}
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="font-body text-base text-foreground/70 leading-relaxed mb-8"
        >
          {step.description}
        </motion.p>

        {/* Video */}
        <motion.div
          variants={itemVariants}
          data-ocid="step.video.panel"
          className={cn(
            "relative rounded-xl overflow-hidden mb-8 video-glow",
            colors.glow,
          )}
        >
          {/* Gradient overlay for polish */}
          <div
            className={cn(
              "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
              step.phaseOrder % 2 !== 0
                ? "from-transparent via-[oklch(0.78_0.16_82/0.6)] to-transparent"
                : "from-transparent via-[oklch(0.72_0.14_185/0.6)] to-transparent",
            )}
          />
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${step.youtubeVideoId}`}
              title={step.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </motion.div>

        {/* Key Learning Points */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-4 w-4 text-primary" />
            <h2 className="font-heading text-sm font-semibold uppercase tracking-widest text-foreground/80">
              Key Learning Points
            </h2>
          </div>
          <div className="space-y-3">
            {step.keyPoints.map((point) => (
              <motion.div
                key={point}
                variants={itemVariants}
                className="key-point-bullet flex items-start gap-3 px-4 py-3 rounded-lg"
              >
                <Sparkles className="h-4 w-4 flex-shrink-0 text-primary mt-0.5" />
                <span className="font-body text-sm text-foreground/85 leading-relaxed">
                  {point}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mark as Complete */}
        <motion.div variants={itemVariants} className="mb-8">
          <button
            type="button"
            data-ocid="step.complete.toggle"
            onClick={onToggleComplete}
            className={cn(
              "w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl",
              "font-heading font-semibold text-sm transition-all duration-300",
              "border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              isCompleted
                ? "bg-[oklch(0.78_0.16_82/0.15)] border-[oklch(0.78_0.16_82/0.4)] text-gold hover:bg-[oklch(0.78_0.16_82/0.08)]"
                : "bg-primary border-primary text-primary-foreground hover:bg-primary/90 glow-gold",
            )}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Completed — Click to Undo
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" />
                Mark as Complete
              </>
            )}
          </button>
        </motion.div>

        {/* Navigation */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-between gap-4 pt-4 border-t border-border"
        >
          <Button
            data-ocid="step.prev.button"
            variant="outline"
            onClick={onPrev}
            disabled={!hasPrev}
            className={cn(
              "flex items-center gap-2 font-heading font-medium text-sm",
              "border-border bg-surface-1 hover:bg-surface-2 hover:text-foreground",
              "disabled:opacity-30",
            )}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          {/* Step dots */}
          <div className="hidden sm:flex items-center gap-1.5">
            {CRYPTO_STEPS.map((s, i) => (
              <div
                key={s.id}
                className={cn(
                  "rounded-full transition-all duration-300",
                  i === stepIndex
                    ? "w-5 h-1.5 bg-primary"
                    : s.id === step.id
                      ? "w-1.5 h-1.5 bg-primary"
                      : "w-1.5 h-1.5 bg-surface-3",
                )}
              />
            ))}
          </div>

          <Button
            data-ocid="step.next.button"
            onClick={onNext}
            disabled={!hasNext}
            className={cn(
              "flex items-center gap-2 font-heading font-semibold text-sm",
              "bg-primary text-primary-foreground hover:bg-primary/90",
              "disabled:opacity-30",
              hasNext && "glow-gold",
            )}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
