import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className={`relative flex items-center w-16 h-8 border border-[0.5px] rounded-full p-1 transition-colors duration-300 ${isDark ? "border-teal-500/50" : "border-gray-300/70"} `}
      style={{
        backgroundColor: isDark ? "hsl(var(--secondary))" : "hsl(var(--muted))",
      }}
      aria-label="Toggle theme"
    >
      <div className="absolute inset-0 flex items-center justify-between px-2 z-10">
        <Sun
          className={`w-4 h-4 transition-colors duration-300 ${
            isDark ? "text-muted-foreground opacity-50" : "text-amber-400"
          }`}
        />

        <Moon
          className={`w-4 h-4 transition-colors duration-300 ${
            isDark ? "fill-teal-500" : "fill-foreground opacity-40"
          }`}
        />
      </div>
      <motion.div
        className="w-6 h-6 rounded-full bg-foreground z-0"
        animate={{ x: isDark ? 32 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
};

export default ThemeToggle;
