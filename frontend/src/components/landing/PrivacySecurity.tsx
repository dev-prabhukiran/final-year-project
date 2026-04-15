import { motion } from "framer-motion";
import { Lock, CloudOff, ShieldCheck } from "lucide-react";

const PrivacySecurity = () => {
  return (
    <section id="privacy" className="py-24">
      <div className="section-container">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6 glow-shadow"
            animate={{ boxShadow: ["0 0 20px hsl(168 85% 47% / 0.2)", "0 0 40px hsl(168 85% 47% / 0.35)", "0 0 20px hsl(168 85% 47% / 0.2)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Lock className="text-primary" size={28} />
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Your Voice. Your Data.{" "}
            <span className="gradient-text">Your Control.</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-12">
            We believe privacy is a right, not a feature. VoiceScribe is designed with security at its core.
          </p>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: CloudOff, text: "No unnecessary cloud storage" },
              { icon: ShieldCheck, text: "Secure streaming protocol" },
              { icon: Lock, text: "No third-party data sharing" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="glass-card rounded-xl p-5 flex flex-col items-center gap-3"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <item.icon className="text-primary" size={20} />
                <span className="text-sm text-muted-foreground">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivacySecurity;
