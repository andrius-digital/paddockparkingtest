import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import MagneticButton from "@/components/effects/MagneticButton";
import xxiiLogo from "@/assets/xxii-century-logo.svg";
import ctShopLogo from "@/assets/ct-shop-logo.webp";
import paddockLogo from "@/assets/paddock-logo-white.webp";

const locations = [
  { name: "6060 W Washington St", path: "/locations/washington-st" },
  { name: "325 S 31st Ave", path: "/locations/31st-ave" },
  { name: "2005 E Elwood St", path: "/locations/elwood-st" },
];

const services = [
  { name: "Heavy Equipment Storage", path: "/services/heavy-equipment-storage" },
  { name: "Commercial Vehicle Storage", path: "/services/commercial-vehicle-storage" },
  { name: "Contractor Storage", path: "/services/contractor-storage" },
  { name: "Machinery Storage", path: "/services/machinery-storage" },
  { name: "Outdoor Storage Yard", path: "/services/outdoor-storage-yard" },
  { name: "Container Storage", path: "/services/container-storage" },
  { name: "RV & Trailer Storage", path: "/services/rv-trailer-storage" },
];

// Partner button component with branded styling
const PartnerButton = ({ 
  name, 
  url, 
  logo, 
  brandColors 
}: { 
  name: string; 
  url: string; 
  logo?: string;
  brandColors: { bg: string; hover: string; border: string; glow: string };
}) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "group relative flex items-center gap-2 px-4 py-2 rounded-lg overflow-hidden transition-all duration-500",
      "border-2 hover:scale-105 hover:shadow-lg",
      brandColors.bg,
      brandColors.border,
      brandColors.hover
    )}
    style={{
      boxShadow: `0 0 0 0 ${brandColors.glow}`,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = `0 4px 20px -2px ${brandColors.glow}`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = `0 0 0 0 ${brandColors.glow}`;
    }}
  >
    {/* Animated gradient overlay */}
    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
    
    {/* Logo */}
    {logo ? (
      <img src={logo} alt={name} className="h-5 w-auto relative z-10" />
    ) : (
      <span className="text-xs font-bold text-white relative z-10">{name.split(' ')[0]}</span>
    )}
    
    {/* Name */}
    <span className="text-xs font-semibold text-white relative z-10 whitespace-nowrap">
      {name}
    </span>
    
    {/* Arrow icon */}
    <ExternalLink className="w-3 h-3 text-white/70 group-hover:text-white relative z-10 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </a>
);

const partners = [
  { 
    name: "CT Truck Shop", 
    url: "https://cttruckshop.com",
    logo: ctShopLogo,
    brandColors: {
      bg: "bg-gradient-to-r from-[#2c8ec9] to-[#1a5a8a]",
      hover: "hover:from-[#3aa3e0] hover:to-[#2c8ec9]",
      border: "border-[#2c8ec9]/50",
      glow: "rgba(44, 142, 201, 0.5)"
    }
  },
  { 
    name: "XXII Century", 
    url: "https://goxxii.com",
    logo: xxiiLogo,
    brandColors: {
      bg: "bg-gradient-to-r from-[#1a1f4e] to-[#2d3a7a]",
      hover: "hover:from-[#232966] hover:to-[#3a4a9a]",
      border: "border-[#4ecdc4]/50",
      glow: "rgba(78, 205, 196, 0.4)"
    }
  },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Partner bar */}
      <div className="bg-primary/5 border-b border-border/50 py-2 hidden md:block">
        <div className="container-custom">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Trusted Partners</span>
              <div className="flex items-center gap-3">
                {partners.map((partner) => (
                  <PartnerButton
                    key={partner.name}
                    name={partner.name}
                    url={partner.url}
                    logo={partner.logo}
                    brandColors={partner.brandColors}
                  />
                ))}
              </div>
            </div>
            <a
              href="tel:602-922-3737"
              className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-accent transition-colors"
            >
              <Phone className="w-3 h-3" />
              Call us: 602-922-3737
            </a>
          </div>
        </div>
      </div>

      <header 
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500",
          isScrolled 
            ? "bg-primary shadow-lg border-b border-border/20" 
            : "bg-primary/95 backdrop-blur-md border-b border-border/10"
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <MagneticButton strength={0.2}>
              <Link to="/" className="flex items-center group relative">
                <div 
                  className={cn(
                    "relative overflow-hidden transition-all duration-500",
                    isScrolled ? "h-10" : "h-12"
                  )}
                >
                  <img 
                    src={paddockLogo} 
                    alt="Paddock Parking" 
                    className={cn(
                      "h-full w-auto object-contain transition-all duration-300",
                      "group-hover:brightness-110 group-hover:drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                    )}
                  />
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </div>
              </Link>
            </MagneticButton>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group",
                  isActive("/") ? "text-accent" : "text-primary-foreground/90 hover:text-accent"
                )}
              >
                Home
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>

              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 text-primary-foreground/90 hover:text-accent group">
                  Services <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 backdrop-blur-md bg-background/95 border-border/50">
                  {services.map((service) => (
                    <DropdownMenuItem key={service.path} asChild>
                      <Link to={service.path} className="w-full cursor-pointer hover:text-accent transition-colors">
                        {service.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Locations Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 text-primary-foreground/90 hover:text-accent group">
                  Locations <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 backdrop-blur-md bg-background/95 border-border/50">
                  {locations.map((loc) => (
                    <DropdownMenuItem key={loc.path} asChild>
                      <Link to={loc.path} className="w-full cursor-pointer hover:text-accent transition-colors">
                        {loc.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                to="/about"
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group",
                  isActive("/about") ? "text-accent" : "text-primary-foreground/90 hover:text-accent"
                )}
              >
                About Us
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>

              <Link
                to="/blog"
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group",
                  isActive("/blog") ? "text-accent" : "text-primary-foreground/90 hover:text-accent"
                )}
              >
                Blog
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>

              <Link
                to="/partner"
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group",
                  isActive("/partner") ? "text-accent" : "text-primary-foreground/90 hover:text-accent"
                )}
              >
                Partner With Us
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>

              <Link
                to="/contact"
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 relative group",
                  isActive("/contact") ? "text-accent" : "text-primary-foreground/90 hover:text-accent"
                )}
              >
                Contact
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            </nav>

            {/* CTA + Phone */}
            <div className="hidden lg:flex items-center gap-4">
              <MagneticButton>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-button hover:shadow-glow transition-all duration-300 relative overflow-hidden group">
                  <Link to="/contact">
                    <span className="relative z-10">Book Your Space</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </Link>
                </Button>
              </MagneticButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-primary-foreground hover:text-accent transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden py-4 border-t border-border animate-fade-in">
              {/* Mobile Partner Links */}
              <div className="mb-4 pb-4 border-b border-border/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3 px-4 font-semibold">Our Partners</p>
                <div className="flex flex-wrap gap-2 px-4">
                  {partners.map((partner) => (
                    <PartnerButton
                      key={partner.name}
                      name={partner.name}
                      url={partner.url}
                      logo={partner.logo}
                      brandColors={partner.brandColors}
                    />
                  ))}
                </div>
              </div>

              <nav className="flex flex-col gap-2">
                <Link
                  to="/"
                  className="px-4 py-3 text-foreground hover:bg-secondary hover:text-accent rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                
                <div className="px-4 py-2">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Services</p>
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block py-2 pl-2 text-foreground hover:text-accent transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>

                <div className="px-4 py-2">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Locations</p>
                  {locations.map((loc) => (
                    <Link
                      key={loc.path}
                      to={loc.path}
                      className="block py-2 pl-2 text-foreground hover:text-accent transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {loc.name}
                    </Link>
                  ))}
                </div>

                <Link
                  to="/about"
                  className="px-4 py-3 text-foreground hover:bg-secondary hover:text-accent rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  to="/blog"
                  className="px-4 py-3 text-foreground hover:bg-secondary hover:text-accent rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Blog
                </Link>
                <Link
                  to="/partner"
                  className="px-4 py-3 text-foreground hover:bg-secondary hover:text-accent rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Partner With Us
                </Link>
                <Link
                  to="/contact"
                  className="px-4 py-3 text-foreground hover:bg-secondary hover:text-accent rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>

                <div className="mt-4 px-4 flex flex-col gap-3">
                  <a
                    href="tel:602-922-3737"
                    className="flex items-center justify-center gap-2 py-3 border border-border rounded-lg text-foreground font-medium hover:border-accent hover:text-accent transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    602-922-3737
                  </a>
                  <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                    <Link to="/contact" onClick={() => setIsOpen(false)}>Book Your Space</Link>
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
