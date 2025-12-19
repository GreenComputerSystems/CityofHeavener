import { Link } from '@tanstack/react-router';
import { Facebook, Phone, Mail, MapPin, ExternalLink, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-wolves-950 via-dark-900 to-wolves-950" />
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />

      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-wolves-500 to-wolves-600 rounded-xl shadow-glow">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="currentColor">
                    <path d="M12 2C8.5 2 5.5 4.5 4 8c-1 2.5-1 5.5 0 8 1.5 3.5 4.5 6 8 6s6.5-2.5 8-6c1-2.5 1-5.5 0-8-1.5-3.5-4.5-6-8-6zm-3 7c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1zm6 0c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1zm-6 6c0-.5 1-1 3-1s3 .5 3 1c0 1-1.5 2-3 2s-3-1-3-2z"/>
                  </svg>
                </div>
                <div>
                  <span className="text-xl font-bold text-white">City of Heavener</span>
                  <p className="text-wolves-300 text-sm font-medium">Home of the Wolves</p>
                </div>
              </div>
              <p className="text-dark-300 leading-relaxed mb-6">
                Serving our community with dedication and pride. A welcoming place to live, work, and raise a family.
              </p>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-wolves-400 group-hover:text-wolves-300" />
                <span className="font-medium">Follow on Facebook</span>
              </a>
            </div>

            <div>
              <h3 className="text-sm font-bold text-wolves-400 uppercase tracking-wider mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/agenda', label: 'Agenda Center' },
                  { to: '/calendar', label: 'City Calendar' },
                  { to: '/about', label: 'About Heavener' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-dark-300 hover:text-gold-400 transition-colors font-medium flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 bg-wolves-600 rounded-full group-hover:bg-gold-400 transition-colors" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-wolves-400 uppercase tracking-wider mb-6">Online Services</h3>
              <ul className="space-y-3">
                {[
                  { href: 'https://codemgmt.net/heavener-oklahoma/', label: 'City Ordinances' },
                  { href: 'https://ezticketpay.com/make-a-payment/', label: 'Pay Citation' },
                  { href: 'https://www.invoicecloud.com/heavenerok', label: 'Utility Bill Pay' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-dark-300 hover:text-gold-400 transition-colors font-medium group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-wolves-400 uppercase tracking-wider mb-6">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-wolves-800/50 rounded-xl flex-shrink-0">
                    <MapPin className="w-5 h-5 text-wolves-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Heavener, Oklahoma</p>
                    <p className="text-dark-400 text-sm">Le Flore County</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-wolves-800/50 rounded-xl flex-shrink-0">
                    <Phone className="w-5 h-5 text-wolves-400" />
                  </div>
                  <div>
                    <a href="tel:19186532217" className="text-white font-medium hover:text-gold-400 transition-colors">
                      918.653.2217
                    </a>
                    <p className="text-dark-400 text-sm">City Hall</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-wolves-800/50 rounded-xl flex-shrink-0">
                    <Mail className="w-5 h-5 text-wolves-400" />
                  </div>
                  <div>
                    <a href="mailto:HeavenerCity@gmail.com" className="text-white font-medium hover:text-gold-400 transition-colors break-all">
                      HeavenerCity@gmail.com
                    </a>
                    <p className="text-dark-400 text-sm">Email Us</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
              <p className="text-dark-400">
                Copyright 2025 | <span className="text-white font-medium">City of Heavener</span> | All Rights Reserved
              </p>
              <a
                href="https://Green.Computer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-gold-400 transition-colors flex items-center gap-1"
              >
                Green Computer
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
