import React, { useState } from 'react';
import gradient from '../assets/gradient.jpg';

export default function FAQ() {
  // Estado para controlar qué pregunta está abierta (guarda el índice)
  const [openIndex, setOpenIndex] = useState(0); // La primera abierta por defecto como en el diseño

  const faqs = [
    {
      question: "Do I need to understand blockchain to use TrustBid?",
      answer: "No. Blockchain is completely invisible to you. You record transactions, generate reports, and share dashboards — exactly like you would in any other tool. Behind the scenes, we anchor your audit trail to Stellar for verification, but you never interact with wallets, keys, or crypto. The only thing you'll notice is that your reports are now tamper-proof."
    },
    {
      question: "Will TrustBid replace my accounting software?",
      answer: "No, TrustBid acts as a transparency and traceability layer that complements your existing systems, making it easier to generate donor-ready reports without heavy manual Excel reconciliation."
    },
    {
      question: "What happens to my data? Is it private?",
      answer: "Your data security and privacy are central to our infrastructure. Financial transparency is handled with cryptographic proof, keeping sensitive identity details protected."
    }
  ];

  return (
    <section 
      className="w-full bg-cover bg-center text-white pt-16 pb-16 px-6 relative overflow-hidden"
      style={{backgroundImage: `url(${gradient})`, minHeight: 'auto'}}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Lado Izquierdo: Título */}
        <div className="flex flex-col justify-center max-w-md h-full">
          <h2 
            className="font-medium leading-none"
            style={{
              fontFamily: 'Outfit',
              fontWeight: 500,
              fontSize: '50px',
              lineHeight: '100%',
              letterSpacing: '0%',
              width: '398px',
              height: '125px',
              opacity: 1
            }}
          >
            Frequently asked questions
          </h2>
        </div>

        {/* Lado Derecho: Acordeón de preguntas */}
        <div className="space-y-0">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="border-b transition-all duration-300"
                style={{borderColor: '#0b28fe'}}
              >
                <button
                  className="w-full flex items-center justify-between text-left py-4 hover:text-blue-300 transition-colors gap-0"
                  style={{fontFamily: 'Inter'}}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span 
                    className="text-white"
                    style={{
                      fontFamily: 'Inter',
                      fontWeight: 300,
                      fontSize: '20px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      textAlign: 'justify',
                      width: '495px',
                      height: '23px'
                    }}
                  >
                    {faq.question}
                  </span>
                  <span 
                    className="text-white flex-shrink-0"
                    style={{
                      fontFamily: 'Inter',
                      fontWeight: 600,
                      fontSize: '40px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      textAlign: 'justify',
                      width: '20px',
                      height: '29px',
                      order: -1,
                      marginRight: '-20px'
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                
                {/* Contenido desplegable con animación simple */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] opacity-100 mb-4' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p 
                    className="text-gray-300 text-sm leading-relaxed pr-6"
                    style={{fontFamily: 'Inter'}}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
          
          <div className="pt-6">
            <a 
              href="#faqs" 
              className="text-base font-semibold text-white hover:text-gray-200 transition"
              style={{fontFamily: 'Inter'}}
            >
              See More FAQs
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}