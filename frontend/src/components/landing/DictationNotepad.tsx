import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const sampleText =
  "The quick brown fox jumps over the lazy dog. VoiceScribe captures every word with incredible accuracy, streaming your speech in real time...";

const DictationNotepad = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (charIndex < sampleText.length) {
      const timeout = setTimeout(
        () => {
          setDisplayedText(sampleText.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        },
        40 + Math.random() * 30,
      );
      return () => clearTimeout(timeout);
    } else {
      setIsTyping(false);
      const resetTimeout = setTimeout(() => {
        setDisplayedText("");
        setCharIndex(0);
        setIsTyping(true);
      }, 3000);
      return () => clearTimeout(resetTimeout);
    }
  }, [charIndex]);

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 gradient-bg-radial opacity-50" />
      <div className="section-container relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Start Writing With <span className="gradient-text">Your Voice</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            No typing. No ads. No distractions.
          </p>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto glass-card rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Editor toolbar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <span className="text-xs text-muted-foreground font-mono">
              voicescribe-notepad.txt
            </span>
            <div className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${isTyping ? "bg-primary animate-pulse" : "bg-muted-foreground"}`}
              />
              <span className="text-xs text-muted-foreground">
                {isTyping ? "Listening..." : "Paused"}
              </span>
            </div>
          </div>

          {/* Editor body */}
          <div className="p-6 min-h-[200px] font-mono text-sm leading-relaxed text-foreground/90">
            {displayedText}
            <span
              className={`inline-block w-0.5 h-4 bg-primary ml-0.5 align-middle ${
                isTyping ? "animate-pulse" : "opacity-0"
              }`}
            />
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link to={"/dashboard"}>
            <Button variant="hero" size="lg" className="gap-2">
              <Mic size={18} />
              Start Dictating Free
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default DictationNotepad;
