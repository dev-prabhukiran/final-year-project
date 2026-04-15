const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <svg
              width="24"
              height="24"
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
            <span className="font-display text-sm font-semibold text-foreground">
              Voice<span className="text-primary">Scribe</span>
            </span>
          </div>

          <p className="text-xs text-muted-foreground">
            © 2026 VoiceScribe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
