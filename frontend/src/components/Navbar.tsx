import ThemeToggle from "./ThemeToggle";
import ProfileDropdown from "./ProfileDropdown";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/auth/AuthContext";
import SpeechHealthIndicator from "./SpeechHealthIndicator";

interface NavbarProps {}

const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  return (
    <nav className="h-16 flex items-center justify-between px-5 border-b border-border bg-card/80 backdrop-blur-sm shrink-0 z-50">
      <Link to={"/"}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg  flex items-center justify-center">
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
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            Voice<span className="text-primary">Scribe</span>
          </span>
        </div>
      </Link>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <SpeechHealthIndicator />
        {isAuthenticated ? (
          <ProfileDropdown />
        ) : (
          <>
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="hero" size="sm">
                Sign Up
              </Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
