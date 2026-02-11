import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import logo from "@assets/HSM_1765151033540.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Don't show header on investor portal
  if (location === "/investors") return null;

  const links = [
    { href: "#about", label: "Vision" },
    { href: "#land", label: "The Land" },
    { href: "#living", label: "Living" },
    { href: "#community", label: "Community" },
    { href: "#contact", label: "Get Involved" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b-2",
        scrolled
          ? "bg-tex-cream/95 backdrop-blur-sm border-tex-oak/10 py-2 shadow-sm"
          : "bg-transparent border-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <img 
            src={logo} 
            alt="Homestead San Marcos" 
            className="h-12 w-12 md:h-16 md:w-16 object-contain transition-transform group-hover:scale-105" 
          />
          <div className="hidden md:block">
            <h1 className="font-heading-main text-2xl leading-none text-tex-oak tracking-widest">Homestead</h1>
            <p className="font-heading-western text-xs text-tex-clay tracking-wider uppercase">San Marcos, TX</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-heading-main text-lg tracking-wider text-tex-oak/80 hover:text-tex-clay transition-colors uppercase"
            >
              {link.label}
            </a>
          ))}
          <Link href="/investors">
            <a className="text-xs font-bold uppercase tracking-widest text-tex-oak/50 hover:text-tex-oak border border-tex-oak/20 px-3 py-1 rounded hover:bg-tex-oak/5 transition-all">
              Investor Portal
            </a>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-tex-oak p-2 hover:bg-tex-oak/10 rounded"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-tex-cream border-b-2 border-tex-oak p-4 shadow-lg flex flex-col gap-4 animate-in slide-in-from-top-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-heading-main text-xl tracking-wider text-tex-oak py-2 border-b border-tex-oak/10"
            >
              {link.label}
            </a>
          ))}
          <Link href="/investors">
            <a className="font-heading-main text-sm text-tex-oak/60 py-2">
              Investor Portal Access
            </a>
          </Link>
        </div>
      )}
    </header>
  );
}
