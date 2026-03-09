import { Button } from "@/components/ui/button";
import { RotateCcw, Star, TrendingUp, Trophy } from "lucide-react";
import { motion } from "motion/react";

interface CompletionScreenProps {
  onRestart: () => void;
}

export function CompletionScreen({ onRestart }: CompletionScreenProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center max-w-md"
      >
        {/* Trophy icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.5,
            type: "spring",
            stiffness: 200,
          }}
          className="flex items-center justify-center w-20 h-20 rounded-2xl bg-[oklch(0.78_0.16_82/0.15)] border border-[oklch(0.78_0.16_82/0.3)] mx-auto mb-6 glow-gold"
        >
          <Trophy className="h-10 w-10 text-gold" />
        </motion.div>

        {/* Stars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          {(["s1", "s2", "s3", "s4", "s5"] as const).map((key, i) => (
            <motion.div
              key={key}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.08 }}
            >
              <Star className="h-5 w-5 fill-gold text-gold" />
            </motion.div>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-4xl font-bold text-foreground mb-3"
        >
          Course Complete!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-body text-base text-foreground/60 leading-relaxed mb-8"
        >
          You've completed all 15 steps of the Crypto Trading Guide. You now
          have the knowledge to trade confidently and safely.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            onClick={onRestart}
            variant="outline"
            className="flex items-center gap-2 border-border bg-surface-1 hover:bg-surface-2 font-heading font-medium"
          >
            <RotateCcw className="h-4 w-4" />
            Review from Start
          </Button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
            <TrendingUp className="h-4 w-4 text-gold" />
            <span className="font-heading text-sm font-semibold text-gold">
              Now go trade! 🚀
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
