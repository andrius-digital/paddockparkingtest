import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-heading font-bold text-xl">P</span>
              </div>
              <div>
                <span className="font-heading font-bold text-xl">Paddock</span>
                <span className="font-heading font-bold text-xl text-accent ml-1">Parking</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6">
              Phoenix's premier heavy equipment & commercial vehicle storage facility. Secure, accessible, and professional storage solutions since 2015.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">
                About Us
              </Link>
              <Link to="/services/heavy-equipment-storage" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Heavy Equipment Storage
              </Link>
              <Link to="/services/commercial-vehicle-storage" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Commercial Vehicle Storage
              </Link>
              <Link to="/blog" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Blog
              </Link>
              <Link to="/partner" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Partner With Us
              </Link>
              <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Our Locations</h3>
            <div className="flex flex-col gap-4">
              <Link to="/locations/washington-st" className="flex items-start gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>6060 W Washington St, Phoenix, AZ 85043</span>
              </Link>
              <Link to="/locations/31st-ave" className="flex items-start gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>325 S 31st Ave, Phoenix, AZ 85009</span>
              </Link>
              <Link to="/locations/elwood-st" className="flex items-start gap-3 text-primary-foreground/80 hover:text-accent transition-colors">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>2005 E Elwood St, Phoenix, AZ 85040</span>
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
            <div className="flex flex-col gap-4">
              <a
                href="tel:602-922-3737"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>602-922-3737</span>
              </a>
              <a
                href="mailto:info@paddockparking.com"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors"
              >
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@paddockparking.com</span>
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span>24/7 Secure Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>© {currentYear} Paddock Parking. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
