import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
      <div className="absolute inset-0 gradient-bg-radial" />

      <div className="section-container relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Start <span className="gradient-text">Speaking?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Join thousands who've already made the switch from typing to
            speaking.
          </p>
          <Link to={"/dashboard"}>
            <Button
              variant="cta"
              size="lg"
              className="gap-2 text-base px-10 py-6"
            >
              <Mic size={20} />
              Try VoiceScribe Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
