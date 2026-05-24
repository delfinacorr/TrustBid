// src/components/Features.jsx
import React from 'react';
import motionPattern from '../assets/motion-pattern.jpg'; // Tu imagen original de la tablet

export default function Features() {
  return (
    <section className="bg-white text-gray-900 pt-24 pb-12 px-6">
      
      {/* Título y subtítulo principal */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          Your reporting problem, <span className="text-blue-600">solved.</span>
        </h2>
        <p className="text-gray-500 mt-4 text-lg">
          Generate donor-ready reports automatically. No more manual Excel reconciliation.
        </p>
      </div>

      {/* CONTENEDOR DE LA TABLET CORREGIDO (Muestra la foto completa y real) */}
      <div className="max-w-4xl mx-auto flex justify-center">
        {/* Eliminamos el 'overflow-hidden' y el 'aspect-ratio' que recortaban la imagen */}
        <div className="relative max-w-2xl w-full flex justify-center items-center">
          
          {/* La imagen ahora es h-auto y object-contain para que se dibuje idéntica a tu archivo original */}
          <img 
            src={motionPattern} 
            alt="TrustBid Motion Pattern" 
            className="w-full h-auto object-contain drop-shadow-2xl select-none pointer-events-none"
          />
          
          {/* Capa de texto opcional encima si no viene integrada en tu exportación */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <h3 className="text-white select-none" style={{fontFamily: 'Inter', fontWeight: 300, fontSize: 'clamp(48px, 12vw, 96px)', lineHeight: '100%', letterSpacing: '0%', textAlign: 'center'}}>
              Motion <br /> Pendiente
            </h3>
          </div>

        </div>
      </div>

    </section>
  );
}