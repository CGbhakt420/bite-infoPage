import { Button } from "@/components/ui/button";

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar = ({ onCtaClick }: NavbarProps) => {
  const links = [
    { label: "How it Works", href: "#workflow" },
    { label: "ROI", href: "#roi" },
    { label: "Features", href: "#features" },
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
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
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
          onClick={onCtaClick}
          className="text-xs hover:bg-accent hover:text-accent-foreground transition-none"
        >
          Book Demo
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
