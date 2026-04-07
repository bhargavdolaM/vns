import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/trainings', label: 'Trainings' },
    { path: '/certifications', label: 'Certifications' },
    { path: '/immigrations', label: 'Immigrations' },
    { path: '/placement', label: 'Placement' },
    { path: '/interview-prep', label: 'Interview Prep' },
    { path: '/contact', label: 'Contact' },
  ];
  
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-zinc-200">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group"
            data-testid="nav-logo-link"
          >
            <div className="w-12 h-12 bg-brand flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-xl tracking-tight text-zinc-900">
                VNS TALENT HUB
              </div>
              <div className="text-[10px] font-mono tracking-wider text-zinc-500">
                PROFESSIONAL TRAINING
              </div>
            </div>
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-${link.label.toLowerCase().replace(' ', '-')}-link`}
                className={`px-4 py-2 text-sm font-medium tracking-tight transition-colors ${
                  isActive(link.path)
                    ? 'text-brand border-b-2 border-brand'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          {/* CTA Button */}
          <Link
            to="/contact"
            data-testid="nav-book-demo-button"
            className="hidden md:block bg-brand text-white px-6 py-3 font-bold text-sm tracking-tight border border-transparent hover:border-black brutalist-button"
          >
            BOOK DEMO
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2"
            data-testid="mobile-menu-button"
            onClick={() => alert('Mobile menu - to be implemented')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;