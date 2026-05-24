// src/components/Footer.jsx
import React from 'react';
import logoFooter from '../assets/logofooter.jpg';

export default function Footer() {
  const navigationLinks = [
    { label: 'Problem', href: '#' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Join waitlist', href: '#' },
  ];

  const resourceLinks = [
    { label: 'Contact', href: '#footer' },
    { label: 'Docs', href: '#' },
    { label: 'FAQ', href: '#' },
  ];

  const socialLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/trustbidapp/' },
    { label: 'X', href: 'https://x.com/TrustBidApp' },
    { label: 'Instagram', href: 'https://www.instagram.com/trustbid_/' },
  ];

  return (
    <footer id="footer" className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Contenido principal - Flex con logo izquierda y links derecha en la misma linea */}
        <div className="flex justify-between items-start border-b border-white/10 pb-8">
          {/* Logo y descripción - lado izquierdo */}
          <div>
            <img 
              src={logoFooter} 
              alt="TrustBid Logo" 
              className="h-10 mb-4"
            />
            <p className="text-sm text-white">From funds to impact.</p>
          </div>

          {/* Links derechos - Grid compacto alineado arriba */}
          <div className="grid grid-cols-3 gap-6 text-sm text-gray-400">
            {/* Navigation */}
            <div>
              <h3 className="font-semibold text-white mb-4">Navigation</h3>
              <ul className="space-y-2">
                {navigationLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="hover:text-white transition"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-2">
                {resourceLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="hover:text-white transition"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-semibold text-white mb-4">Social</h3>
              <ul className="space-y-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-600">
          © 2026 TrustBid. All rights reserved.
        </div>
      </div>
    </footer>
  );
}