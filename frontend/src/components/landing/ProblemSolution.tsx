import { motion } from "framer-motion";
import { Server, Network } from "lucide-react";

const ProblemSolution = () => {
  return (
    <section id="features" className="py-24 relative h-screen flex items-center">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Why Traditional Voice Systems{" "}
            <span className="text-muted-foreground">Feel Slow</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Instead of sending everything to one server, we distribute processing intelligently to keep things fast and scalable.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Traditional */}
          <motion.div
            className="glass-card rounded-xl p-8 relative overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-5">
              <Server className="text-muted-foreground" size={22} />
            </div>
            <h3 className="font-display text-xl font-semibold mb-4">Traditional Systems</h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                High latency — single server bottleneck
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                Slower under heavy load
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                Privacy concerns with centralized data
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                Expensive at scale
              </li>
            </ul>
          </motion.div>

          {/* VoiceScribe */}
          <motion.div
            className="glass-card rounded-xl p-8 relative overflow-hidden border-primary/20"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
              <Network className="text-primary" size={22} />
            </div>
            <h3 className="font-display text-xl font-semibold mb-4">
              VoiceScribe <span className="gradient-text">Distributed</span>
            </h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                Distributed processing — lower latency
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                Scales easily with demand
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                Privacy-first architecture
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                100% free — no hidden costs
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
