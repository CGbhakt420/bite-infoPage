interface FooterProps {
  onCtaClick: () => void;
}

const Footer = ({ onCtaClick }: FooterProps) => {
  const handleClick = () => {
    onCtaClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t-2 border-foreground py-32 md:py-40 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <button
          onClick={handleClick}
          className="text-left group"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] group-hover:text-accent transition-colors duration-300">
            Start your
            <br />
            free trial<span className="text-accent">.</span>
          </h2>
        </button>

        <div className="mt-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <p className="font-mono text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dequeue Retail Technologies Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-8 font-mono text-sm uppercase">
            <a href="/privacy-policy" className="hover:text-accent transition-colors">Privacy</a>
            <a href="/terms-and-conditions" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
