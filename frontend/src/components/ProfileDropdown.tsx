import { useState, useRef, useEffect } from "react";
import { User, LogOut, Keyboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/auth/AuthContext";
import { useShortcuts } from "@/contexts/ShortcutsContext";
import { toast } from "sonner";

const ProfileDropdown = () => {
  const { openShortcuts } = useShortcuts();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const items = [
    {
      icon: User,
      label: "Profile",
      onClick: () => {
        setOpen(false);
        navigate("/profile");
      },
    },
    {
      icon: Keyboard,
      label: "Keyboard Shortcuts",
      onClick: () => {
        setOpen(false);
        openShortcuts();
      },
    },
    { icon: LogOut, label: "Logout", onClick: handleLogout },
  ];

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "";

  return (
    <>
      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors text-primary font-semibold text-sm"
        >
          {initials || <User className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 w-52 rounded-lg border border-border bg-card p-1.5 shadow-xl backdrop-blur-sm z-50"
            >
              <div className="px-3 py-2 border-b border-border mb-1">
                <p className="text-sm font-medium text-foreground">
                  {user?.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user?.email}
                </p>
              </div>
              {items.map(({ icon: Icon, label, onClick }) => (
                <button
                  key={label}
                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm text-foreground hover:bg-muted/50 transition-colors"
                  onClick={onClick}
                >
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  {label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ProfileDropdown;
