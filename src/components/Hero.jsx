// src/components/Hero.jsx
import React from 'react';
import LogoNav from '../assets/LogoNav.jpg';
import gradient from '../assets/gradient.jpg';
import logoGradient from '../assets/logoGradient.jpg';

export default function Hero() {
  return (
    <div className="relative min-h-screen bg-[#02040a] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Navbar - Fixed full width */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-md">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <img src={LogoNav} alt="TrustBid Logo" style={{width: '135px', height: '26px'}} />
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            <a 
              href="#how-it-works" 
              className="nav-link"
            >
              How It Works
            </a>
            <a 
              href="#features" 
              className="nav-link"
            >
              About
            </a>
            <a 
              href="#footer" 
              className="nav-link"
            >
              Contact Us
            </a>
          </div>
          <button className="bg-[#0B28FE] hover:bg-blue-700 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white transition shadow-lg shadow-blue-500/25">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Content - Add margin top for fixed navbar */}
      <div 
        className="relative w-full bg-cover bg-center pt-16 sm:pt-20"
        style={{backgroundImage: `url(${gradient})`, minHeight: '100vh'}}
      >
        {/* Logo Gradient - Responsive positioning */}
        <div 
          className="absolute hidden lg:block opacity-50"
          style={{
            width: '718px',
            height: '622px',
            top: '109px',
            left: '900px',
            mixBlendMode: 'difference',
            objectFit: 'contain'
          }}
        >
          <img src={logoGradient} alt="Logo Gradient" className="w-full h-full object-contain" />
        </div>

        {/* Text Content - Responsive */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-32 flex flex-col justify-center min-h-screen">
          <div className="max-w-2xl">
            {/* Transparency Infrastructure */}
            <span 
              className="block text-white font-medium select-none mb-[clamp(10px,3vw,20px)] text-[clamp(14px,4vw,20px)]"
              style={{
                fontFamily: 'Inter',
                lineHeight: '100%',
                letterSpacing: '0%'
              }}
            >
              TRANSPARENCY INFRASTRUCTURE
            </span>

            {/* Every fund leaves a trace */}
            <h1 
              className="font-bold select-none leading-[0.9] text-[clamp(48px,12vw,100px)] text-gradient-blue"
              style={{
                fontFamily: 'Outfit',
                marginBottom: '0',
                letterSpacing: '0%'
              }}
            >
              Every fund <br /> leaves a trace.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}