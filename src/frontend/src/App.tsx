import { CompletionScreen } from "@/components/CompletionScreen";
import { GuideHeader } from "@/components/GuideHeader";
import { SidebarNav } from "@/components/SidebarNav";
import { StepContent } from "@/components/StepContent";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster } from "@/components/ui/sonner";
import { CRYPTO_STEPS } from "@/data/cryptoSteps";
import { useProgress } from "@/hooks/useProgress";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

export default function App() {
  const [currentStepId, setCurrentStepId] = useState(CRYPTO_STEPS[0].id);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const { completedSteps, toggleStep, isCompleted } = useProgress();

  const currentIndex = CRYPTO_STEPS.findIndex((s) => s.id === currentStepId);
  const currentStep = CRYPTO_STEPS[currentIndex];
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < CRYPTO_STEPS.length - 1;

  const handleSelectStep = useCallback((stepId: number) => {
    setCurrentStepId(stepId);
    // Scroll content area to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handlePrev = useCallback(() => {
    if (hasPrev) {
      setCurrentStepId(CRYPTO_STEPS[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [hasPrev, currentIndex]);

  const handleNext = useCallback(() => {
    if (hasNext) {
      setCurrentStepId(CRYPTO_STEPS[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [hasNext, currentIndex]);

  const handleToggleComplete = useCallback(() => {
    const wasCompleted = isCompleted(currentStepId);
    toggleStep(currentStepId);

    if (!wasCompleted) {
      toast.success("Step completed!", {
        description: `"${currentStep?.title}" marked as done.`,
        duration: 2500,
      });
      // Auto-advance to next step after a brief delay
      if (hasNext) {
        setTimeout(() => {
          setCurrentStepId(CRYPTO_STEPS[currentIndex + 1].id);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 700);
      }
    } else {
      toast("Step unmarked", {
        description: "Progress undone for this step.",
        duration: 2000,
      });
    }
  }, [
    currentStepId,
    isCompleted,
    toggleStep,
    currentStep,
    hasNext,
    currentIndex,
  ]);

  const handleRestart = useCallback(() => {
    setCurrentStepId(CRYPTO_STEPS[0].id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const allCompleted =
    completedSteps.size === CRYPTO_STEPS.length &&
    currentIndex === CRYPTO_STEPS.length - 1 &&
    isCompleted(currentStepId);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          classNames: {
            toast: "bg-surface-2 border-border text-foreground font-body",
            title: "font-heading font-semibold text-foreground",
            description: "text-muted-foreground",
          },
        }}
      />

      {/* Header */}
      <GuideHeader
        completedCount={completedSteps.size}
        totalSteps={CRYPTO_STEPS.length}
        currentStepId={currentStepId}
        completedSteps={completedSteps}
        onSelectStep={handleSelectStep}
        mobileSheetOpen={mobileSheetOpen}
        setMobileSheetOpen={setMobileSheetOpen}
      />

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — desktop only */}
        <aside className="hidden md:flex flex-col w-64 lg:w-72 flex-shrink-0 border-r border-border bg-sidebar">
          <ScrollArea className="flex-1 h-[calc(100vh-56px)]">
            <SidebarNav
              currentStepId={currentStepId}
              completedSteps={completedSteps}
              onSelectStep={handleSelectStep}
            />
          </ScrollArea>
        </aside>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto">
          {/* Atmospheric background noise */}
          <div
            className="fixed inset-0 pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
              backgroundRepeat: "repeat",
              backgroundSize: "128px 128px",
            }}
          />

          <div className="relative px-4 sm:px-6 lg:px-10 xl:px-16 py-8 md:py-10">
            {allCompleted ? (
              <CompletionScreen onRestart={handleRestart} />
            ) : (
              <StepContent
                step={currentStep}
                stepIndex={currentIndex}
                totalSteps={CRYPTO_STEPS.length}
                isCompleted={isCompleted(currentStepId)}
                onToggleComplete={handleToggleComplete}
                onPrev={handlePrev}
                onNext={handleNext}
                hasPrev={hasPrev}
                hasNext={hasNext}
              />
            )}
          </div>

          {/* Footer */}
          <footer className="border-t border-border px-4 sm:px-6 lg:px-10 xl:px-16 py-5">
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
              <p className="font-body text-xs text-muted-foreground">
                © {new Date().getFullYear()}. Built with{" "}
                <span className="text-destructive">♥</span> using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    typeof window !== "undefined"
                      ? window.location.hostname
                      : "",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-bright transition-colors underline underline-offset-2"
                >
                  caffeine.ai
                </a>
              </p>
              <p className="font-body text-xs text-muted-foreground">
                Free crypto education for everyone
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
