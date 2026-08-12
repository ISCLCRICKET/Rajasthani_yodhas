
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-[hsl(220,60%,15%)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <img
              src="https://horizons-cdn.hostinger.com/aa8f24da-b3a1-4795-81a9-ee34f4959372/d574de3f96e2b35152a56727acbcc665.png"
              alt="Delhi Dare Strikers logo"
              className="h-16 w-auto mb-4"
            />
            <p className="text-sm text-white/80 leading-relaxed">
              Representing the heart of India's capital on the national softball cricket stage with fearless ambition and championship spirit.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Quick links</span>
            <nav className="space-y-2">
              <Link to="/" className="block text-sm text-white/80 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
                Home
              </Link>
              <Link to="/about" className="block text-sm text-white/80 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
                About
              </Link>
              <Link to="/squad" className="block text-sm text-white/80 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
                Squad
              </Link>
              <Link to="/fixtures" className="block text-sm text-white/80 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
                Fixtures
              </Link>
              <Link to="/news" className="block text-sm text-white/80 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
                News
              </Link>
            </nav>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contact</span>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[hsl(190,100%,50%)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">info@delhidarestrikers.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[hsl(190,100%,50%)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">+91 11 2345 6789</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[hsl(190,100%,50%)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">Arun Jaitley Stadium, New Delhi</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Follow us</span>
            <div className="flex items-center space-x-4 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[hsl(190,100%,50%)] transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[hsl(190,100%,50%)] transition-all duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[hsl(190,100%,50%)] transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
            <img
              src="https://horizons-cdn.hostinger.com/aa8f24da-b3a1-4795-81a9-ee34f4959372/8b1144b98713a8edea17913756ce7c19.png"
              alt="ISCL logo"
              className="h-12 w-auto"
            />
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-white/60">
            © 2026 Delhi Dare Strikers. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="text-sm text-white/60 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-white/60 hover:text-[hsl(190,100%,50%)] transition-all duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
