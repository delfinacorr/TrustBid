// src/components/Pricing.jsx
import React from 'react';
import gradient from '../assets/gradient.jpg';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      desc: 'For small organizations',
      projects: '1-3 projects',
      price: '$X',
      features: ['Up to 5 projects', 'Real-time dashboard', 'Monthly reports', 'Email support'],
      cta: 'Get Started',
      primary: false
    },
    {
      name: 'Professional',
      desc: 'For growing NGOs',
      projects: '4-15 projects',
      price: '$X',
      features: ['Up to 15 projects', 'Multi-format reports', 'AI Transaction Guard', 'Custom Integrations'],
      cta: 'Get Started',
      primary: true
    },
    {
      name: 'Enterprise',
      desc: 'For large organizations',
      projects: 'Unlimited projects',
      price: '$X',
      features: ['Unlimited projects', 'API access', 'Dedicated support', 'Custom training'],
      cta: 'Contact Sales',
      primary: false
    }
  ];

  return (
    <section 
      className="w-full bg-cover bg-center text-white py-24 px-6 relative overflow-hidden"
      style={{backgroundImage: `url(${gradient})`}}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-white">Pricing Plans</h2>
          <p className="text-gray-300 mt-2">Choose a plan that's right for your organization. Cancel anytime.</p>
        </div>

        <div className="flex justify-center gap-8 items-center mb-16">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className="bg-white text-gray-900 rounded-3xl p-8 shadow-2xl flex flex-col justify-between w-80"
            >
              <div>
                <h3 
                  className="text-2xl font-bold"
                  style={{color: '#001EFF'}}
                >
                  {plan.name}
                </h3>
                <p 
                  className="text-xs mt-1"
                  style={{color: '#797878'}}
                >
                  {plan.desc}
                </p>
                <p 
                  className="text-xs"
                  style={{color: '#797878'}}
                >
                  {plan.projects}
                </p>
                
                <div className="my-6 pb-6 border-b" style={{borderColor: '#0b28fe'}}>
                  <span className="text-4xl font-black text-black">{plan.price}</span>
                  <span className="text-gray-600 text-sm">/month</span>
                </div>

                <ul className="space-y-4 pt-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <div 
                        className="flex items-center justify-center flex-shrink-0 w-6 h-6 rounded-full"
                        style={{backgroundColor: '#0B28FE'}}
                      >
                        <span className="text-white font-bold text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                className={`mt-8 w-full py-3 rounded-full font-semibold transition ${
                  plan.name === 'Starter' 
                    ? 'bg-black text-white hover:bg-gray-800' 
                    : plan.name === 'Professional' 
                    ? 'text-white hover:opacity-90'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
                style={plan.name === 'Professional' ? {backgroundColor: '#5044EF'} : {}}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-300 mt-8">Non-profit & international NGOs: Ask about our 30% discount.</p>
      </div>
    </section>
  );
}