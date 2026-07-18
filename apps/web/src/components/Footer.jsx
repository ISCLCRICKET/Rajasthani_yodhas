
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

function Footer() {

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Players', path: '/players' },
    { name: 'Fixtures', path: '/fixtures' },
    { name: 'Results', path: '/results' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Owners', path: '/owners' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/rajasthani_yodhas/', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: 'https://www.youtube.com/results?search_query=iscl+rajasthan+match', label: 'YouTube' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-secondary-foreground">RY</span>
              </div>
              <div>
                <div className="text-lg font-bold">Rajasthani Yodhas</div>
                <div className="text-xs opacity-80 tracking-wide">ISCL TEAM</div>
              </div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed mb-6 max-w-sm">
              The Pride of Rajasthan. The Spirit of Warriors. The Future of Softball Cricket.
            </p>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href !== '#' ? '_blank' : undefined}
                  rel={social.href !== '#' ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="w-10 h-10 bg-primary-foreground/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-center md:text-left">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-90 hover:opacity-100 hover:text-secondary transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm opacity-90">
              <li className="flex flex-col items-center md:items-start gap-1">
                <span className="text-xs opacity-60 uppercase font-semibold tracking-wider">Email</span>
                <a href="mailto:info@iscl.cricket" className="hover:text-secondary transition-colors font-medium">
                  info@iscl.cricket
                </a>
              </li>
              <li className="flex flex-col items-center md:items-start gap-1">
                <span className="text-xs opacity-60 uppercase font-semibold tracking-wider">Phone</span>
                <a href="tel:+919980745035" className="hover:text-secondary transition-colors font-medium">
                  +91 99807 45035
                </a>
              </li>
              <li className="flex flex-col items-center md:items-start gap-1">
                <span className="text-xs opacity-60 uppercase font-semibold tracking-wider">Address</span>
                <span className="text-xs leading-relaxed max-w-[220px]">
                  NO.8/1-2 Palace Loop road, Opp. Mount Carmel College, Vidhana Soudha, Bangalore North, Bangalore-560001, Karnataka
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm opacity-80">
            © 2026 Rajasthani Yodhas. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <Link to="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
