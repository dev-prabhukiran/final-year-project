import { motion } from "framer-motion";
import { GraduationCap, PenTool, Briefcase, Video } from "lucide-react";

const cases = [
  {
    icon: GraduationCap,
    title: "Students",
    description: "Take lecture notes hands-free.",
  },
  {
    icon: PenTool,
    title: "Writers",
    description: "Turn thoughts into drafts instantly.",
  },
  {
    icon: Briefcase,
    title: "Professionals",
    description: "Document faster without typing strain.",
  },
  {
    icon: Video,
    title: "Transcribers",
    description: "Convert recordings in real-time.",
  },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-24 ">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Built for <span className="gradient-text">Everyone</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Whether you're studying, writing, or working — VoiceScribe adapts to
            you.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {cases.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-xl p-6 text-center group cursor-pointer hover:border-primary/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: "var(--shadow-glow)" }}
            >
              <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
