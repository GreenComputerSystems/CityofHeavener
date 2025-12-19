import { Link } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ExternalLink, ChevronRight } from 'lucide-react';

const quickLinks = [
  { name: 'City Ordinances', href: 'https://codemgmt.net/heavener-oklahoma/', badge: 'New' },
  { name: 'Pay Citation', href: 'https://ezticketpay.com/make-a-payment/', badge: 'New' },
  { name: 'Utility Bill Pay', href: 'https://www.invoicecloud.com/heavenerok', badge: null },
];

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Agenda Center', to: '/agenda' },
  { name: 'City Calendar', to: '/calendar' },
  { name: 'Railroad', to: '/railroad' },
  { name: 'About', to: '/about' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-gradient-to-r from-wolves-900 via-wolves-800 to-wolves-900 text-white py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-6 flex-wrap justify-center">
              <a href="tel:19186532217" className="flex items-center gap-2 hover:text-gold-400 transition-colors group">
                <span className="flex items-center justify-center w-6 h-6 bg-wolves-700 rounded-full group-hover:bg-gold-500 transition-colors">
                  <Phone className="w-3 h-3" />
                </span>
                <span className="font-medium">918.653.2217</span>
              </a>
              <a href="mailto:HeavenerCity@gmail.com" className="flex items-center gap-2 hover:text-gold-400 transition-colors group">
                <span className="flex items-center justify-center w-6 h-6 bg-wolves-700 rounded-full group-hover:bg-gold-500 transition-colors">
                  <Mail className="w-3 h-3" />
                </span>
                <span className="font-medium">HeavenerCity@gmail.com</span>
              </a>
            </div>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-gold-400 transition-colors font-medium"
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="bg-gold-500 text-wolves-900 text-[10px] px-1.5 py-0.5 rounded-full uppercase font-bold tracking-wide">
                      {link.badge}
                    </span>
                  )}
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <nav className={`bg-white transition-all duration-300 ${scrolled ? 'shadow-xl' : 'shadow-md'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-wolves-600 to-wolves-700 rounded-xl shadow-lg group-hover:shadow-glow transition-all duration-300">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
                    <path d="M12 2C8.5 2 5.5 4.5 4 8c-1 2.5-1 5.5 0 8 1.5 3.5 4.5 6 8 6s6.5-2.5 8-6c1-2.5 1-5.5 0-8-1.5-3.5-4.5-6-8-6zm-3 7c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1zm6 0c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1zm-6 6c0-.5 1-1 3-1s3 .5 3 1c0 1-1.5 2-3 2s-3-1-3-2z"/>
                  </svg>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                  <span className="text-[8px] font-bold text-wolves-900">OK</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-dark-900 tracking-tight">City of Heavener</span>
                <span className="text-sm text-wolves-600 font-semibold">Home of the Wolves</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className="relative px-5 py-2.5 text-dark-600 font-semibold hover:text-wolves-700 transition-colors [&.active]:text-wolves-700 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-wolves-500 to-wolves-600 group-hover:w-full transition-all duration-300 [.active_&]:w-full rounded-full" />
                </Link>
              ))}
              <a
                href="https://www.invoicecloud.com/heavenerok"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 btn-wolves text-sm"
              >
                Pay Bill
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <button
              type="button"
              className="md:hidden p-2.5 rounded-xl text-dark-600 hover:bg-wolves-50 hover:text-wolves-700 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-dark-100 bg-white">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-dark-700 font-semibold hover:bg-wolves-50 hover:text-wolves-700 transition-colors [&.active]:bg-wolves-100 [&.active]:text-wolves-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-dark-100">
                <a
                  href="https://www.invoicecloud.com/heavenerok"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wolves w-full justify-center"
                >
                  Pay Utility Bill
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
