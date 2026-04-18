import { motion } from "framer-motion";
import { useEffect } from "react";
import { useSpeechRecognitionContext } from "@/contexts/SpeechRecognitionContext";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SpeechHealthIndicatorProps {}

const BAR_HEIGHTS = [6, 10, 14, 18, 22];

const SpeechHealthIndicator = () => {
  const { isListening, isActivated, hasPermission, speechScore, signalBars } =
    useSpeechRecognitionContext();
  const denied = hasPermission === false;
  const activeBars = denied ? 0 : signalBars;

  const getTooltip = () => {
    if (denied) return "Microphone access denied";
    if (!isListening) return "Microphone idle";
    if (activeBars >= 5)
      return `Excellent – Instant transcription (${Math.round(speechScore)})`;
    if (activeBars >= 3)
      return `Moderate – Slight lag detected (${Math.round(speechScore)})`;
    if (activeBars >= 1)
      return `Poor – Network unstable (${Math.round(speechScore)})`;
    return "Initializing...";
  };

  const tooltip = getTooltip();

  const getBarColor = (index: number) => {
    if (denied) return "bg-foreground/15";
    if (index >= activeBars) return "bg-foreground/15 dark:bg-white/15";
    if (activeBars <= 1) return "bg-[hsl(0_72%_51%)]"; // red
    if (activeBars <= 3) return "bg-yellow-500";
    return "bg-primary";
  };

  useEffect(() => {
    console.log("Score:", speechScore, "Bars:", signalBars);
  }, [speechScore, signalBars]);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={`relative inline-flex items-end gap-[3px] px-3 py-2 rounded-xl border transition-all duration-200 cursor-pointer
            ${denied ? "opacity-50" : ""}
            bg-foreground/[0.03] dark:bg-white/[0.03]
            border-foreground/[0.06] dark:border-white/[0.06]
            hover:border-primary/30 hover:bg-primary/[0.04]
          `}
        >
          {BAR_HEIGHTS.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{
                height: h,
                scaleY: activeBars >= 5 && i < activeBars ? [1, 1.05, 1] : 1,
              }}
              transition={{
                height: { duration: 0.4, delay: i * 0.05, ease: "easeOut" },
                scaleY:
                  activeBars >= 5
                    ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0 },
              }}
              className={`w-[3px] rounded-full transition-colors duration-250 ${getBarColor(i)}`}
              style={{
                boxShadow:
                  activeBars >= 5 && i < activeBars
                    ? "0 0 6px hsl(var(--primary) / 0.4)"
                    : "none",
              }}
            />
          ))}

          {/* Active transcription dot */}
          {isActivated && !denied && (
            <motion.div
              className="absolute -top-0.5 -right-0.5 w-[5px] h-[5px] rounded-full bg-primary"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        className="bg-popover/90 backdrop-blur-md border-border/50 text-xs"
      >
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
};

export default SpeechHealthIndicator;
