import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const location = useLocation();

  return (
    <div className="auth-bg min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Brand */}
      <Link to={"/"}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2.5 mb-8"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="text-primary"
          >
            <rect
              x="2"
              y="8"
              width="3"
              height="12"
              rx="1.5"
              fill="currentColor"
              opacity="0.5"
            />
            <rect
              x="7"
              y="4"
              width="3"
              height="20"
              rx="1.5"
              fill="currentColor"
              opacity="0.7"
            />
            <rect
              x="12"
              y="2"
              width="3"
              height="24"
              rx="1.5"
              fill="currentColor"
            />
            <rect
              x="17"
              y="6"
              width="3"
              height="16"
              rx="1.5"
              fill="currentColor"
              opacity="0.7"
            />
            <rect
              x="22"
              y="9"
              width="3"
              height="10"
              rx="1.5"
              fill="currentColor"
              opacity="0.5"
            />
          </svg>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            Voice<span className="text-primary">Scribe</span>
          </motion.span>
        </motion.div>
      </Link>

      {/* Card with route transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="glass-card w-full max-w-[420px] p-8"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-8 text-xs text-muted-foreground text-center"
      >
        <p>© 2026 VoiceScribe</p>
        <p className="mt-1">
          <span className="link-underline cursor-pointer">Privacy</span>
          <span className="mx-2">·</span>
          <span className="link-underline cursor-pointer">Terms</span>
        </p>
      </motion.footer>
    </div>
  );
};

export default AuthLayout;
