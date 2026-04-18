import { motion } from "framer-motion";
import { Mic, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden h-screen flex items-center justify-center">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 gradient-bg-radial" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.h1
              className="font-display text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Turn Your Voice Into Text.{" "}
              <span className="gradient-text">Instantly.</span>
            </motion.h1>

            <motion.p
              className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Speak naturally. Get accurate, real-time transcription — fast,
              private, and free.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Link to={"/dashboard"}>
                <Button
                  variant="hero"
                  size="lg"
                  className="gap-2 h-14 px-8 rounded-full text-lg"
                >
                  <Mic size={18} />
                  Try Live Dictation
                </Button>
              </Link>
              <Button
                variant="heroOutline"
                size="lg"
                className="gap-2 h-14 px-8 rounded-full text-lg"
              >
                <Play size={16} />
                Watch Demo
              </Button>
            </motion.div>
          </div>

          {/* Right: Glass circle visualizer */}
          <motion.div
            className="relative flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full" />
            <div className="relative w-full aspect-square max-w-md glass-card rounded-full p-8 flex items-center justify-center border-primary/20">
              {/* Waveform bars */}
              <div className="flex items-center gap-1.5 h-32">
                {[
                  { height: "25%", opacity: 0.4, delay: "0.1s" },
                  { height: "50%", opacity: 0.6, delay: "0.3s" },
                  { height: "100%", opacity: 1, delay: "0.5s" },
                  { height: "75%", opacity: 0.8, delay: "0.2s" },
                  { height: "50%", opacity: 0.5, delay: "0.4s" },
                  { height: "25%", opacity: 0.3, delay: "0.6s" },
                ].map((bar, i) => (
                  <div
                    key={i}
                    className="w-2 bg-primary rounded-full waveform-bar"
                    style={{
                      height: bar.height,
                      opacity: bar.opacity,
                      animationDelay: bar.delay,
                    }}
                  />
                ))}
              </div>

              {/* Live badge */}
              <div className="absolute -bottom-4 right-0 glass-card p-4 rounded-xl border border-primary/30">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">
                    Live: 00:42
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
