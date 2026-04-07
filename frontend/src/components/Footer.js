import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white py-20 mt-auto">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-extrabold text-4xl tracking-tighter mb-4">
              VNS TALENT HUB
            </h3>
            <p className="text-zinc-400 text-sm mb-4">
              Trading Name: VNS Consulting & Services
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Empowering careers through expert-led training, global certifications, and dedicated placement support.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/trainings" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  Trainings
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  Certifications
                </Link>
              </li>
              <li>
                <Link to="/placement" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  Placement Assistance
                </Link>
              </li>
              <li>
                <Link to="/immigrations" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  Immigrations
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Courses */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Popular Courses</h4>
            <ul className="space-y-2">
              <li className="text-zinc-400 text-sm">Data Analytics</li>
              <li className="text-zinc-400 text-sm">Cyber Security</li>
              <li className="text-zinc-400 text-sm">AWS DevOps</li>
              <li className="text-zinc-400 text-sm">Digital Marketing</li>
              <li className="text-zinc-400 text-sm">Cloud & AI</li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a 
                href="tel:+918500722789" 
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm"
                data-testid="footer-phone-link"
              >
                <Phone className="w-4 h-4" />
                +91 8500722789
              </a>
              <a 
                href="mailto:info@vnstalenthub.in" 
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm"
                data-testid="footer-email-link"
              >
                <Mail className="w-4 h-4" />
                info@vnstalenthub.in
              </a>
            </div>
            
            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-bold text-sm mb-3">Follow Us</h5>
              <div className="flex gap-3">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-zinc-700 hover:border-white flex items-center justify-center transition-colors"
                  data-testid="social-facebook-link"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-zinc-700 hover:border-white flex items-center justify-center transition-colors"
                  data-testid="social-linkedin-link"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-zinc-700 hover:border-white flex items-center justify-center transition-colors"
                  data-testid="social-twitter-link"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-zinc-700 hover:border-white flex items-center justify-center transition-colors"
                  data-testid="social-instagram-link"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-zinc-700 hover:border-white flex items-center justify-center transition-colors"
                  data-testid="social-youtube-link"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-sm">
              © 2026 VNS Talent Hub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy" className="text-zinc-500 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-zinc-500 hover:text-white text-sm transition-colors">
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