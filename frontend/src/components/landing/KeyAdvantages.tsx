import { motion } from "framer-motion";
import { Zap, Target, Shield, Feather, DollarSign, Brain } from "lucide-react";

const advantages = [
  { icon: Zap, title: "Real-Time", description: "Instant streaming transcription." },
  { icon: Target, title: "High Accuracy", description: "Trained using distributed architecture." },
  { icon: Shield, title: "Private & Secure", description: "No unnecessary storage." },
  { icon: Feather, title: "Lightweight", description: "Runs efficiently in browser." },
  { icon: DollarSign, title: "100% Free", description: "No ads. No hidden cost." },
  { icon: Brain, title: "Smart System", description: "Designed for scalability." },
];

const KeyAdvantages = () => {
  return (
    <section className="py-24">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Key <span className="gradient-text">Advantages</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {advantages.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-xl p-6 flex items-start gap-4 group hover:border-primary/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
            >
              <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={18} />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyAdvantages;
