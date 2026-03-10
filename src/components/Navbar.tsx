import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar = ({ onCtaClick }: NavbarProps) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const links = [
    { label: "How it Works", hash: "#workflow" },
    { label: "ROI", hash: "#roi" },
    { label: "Features", hash: "#features" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b-2 border-foreground">
      <div className="flex items-center justify-between px-8 md:px-12 py-4">
        <span className="text-foreground text-xl md:text-2xl font-black uppercase tracking-tight">
          Dequeue-Bite
        </span>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={isHome ? link.hash : `/${link.hash}`}
              onClick={(e) => {
                if (!isHome) return;
                e.preventDefault();
                window.history.replaceState(null, "", link.hash);
                document.querySelector(link.hash)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-4 py-2 text-sm font-bold uppercase tracking-wide text-foreground hover:bg-foreground hover:text-primary-foreground transition-none"
            >
              {link.label}
            </a>
          ))}
        </div>

        <Button
          variant="brutal-outline"
          size="sm"
          asChild
          className="text-xs hover:bg-accent hover:text-accent-foreground transition-none"
        >
          <a
            href={isHome ? "#contact" : "/#contact"}
            onClick={() => {
              if (!isHome) return;
              window.history.replaceState(null, "", "#contact");
              onCtaClick();
            }}
          >
            Book Demo
          </a>
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
