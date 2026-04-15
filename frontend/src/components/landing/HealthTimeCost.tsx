import { motion } from "framer-motion";
import { Hand, Clock, Coins } from "lucide-react";

const benefits = [
  {
    icon: Hand,
    title: "Reduce Typing Strain",
    description: "Typing for long hours may cause repetitive strain injuries. Let your voice do the work.",
    stat: "3x",
    statLabel: "faster",
  },
  {
    icon: Clock,
    title: "Save Hours of Work",
    description: "Transcribing 1 hour manually can take 3–4 hours. VoiceScribe does it in real time.",
    stat: "0",
    statLabel: "Ads",
  },
  {
    icon: Coins,
    title: "Save Money",
    description: "100x safer and cheaper than human transcription services.",
    stat: "$0",
    statLabel: "Cost",
  },
];

const HealthTimeCost = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 gradient-bg-radial opacity-30" />
      <div className="section-container relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Save Your Hands. Save Your{" "}
            <span className="gradient-text">Time.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-xl p-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <item.icon className="text-primary" size={24} />
              </div>
              <div className="mb-4">
                <span className="font-display text-4xl font-bold gradient-text">{item.stat}</span>
                <span className="text-sm text-muted-foreground ml-2">{item.statLabel}</span>
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthTimeCost;
