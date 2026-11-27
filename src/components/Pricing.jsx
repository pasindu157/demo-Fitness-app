import { useState } from 'react';
import { Check, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const plans = [
  {
    name: 'Starter',
    price: { monthly: 7500, annual: 6000 },
    description: 'Perfect for beginners ready to begin their fitness journey.',
    features: [
      'Gym floor access (5am–10pm)',
      'Basic equipment use',
      'Locker room & showers',
      '1 Group class / week',
      'Fitness assessment',
      'Mobile app access',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: { monthly: 14500, annual: 11600 },
    description: 'The ultimate choice for serious fitness enthusiasts.',
    features: [
      '24/7 Gym access',
      'All equipment & studios',
      'Unlimited group classes',
      '2 PT sessions / month',
      'Nutrition consultation',
      'Guest passes (2/month)',
      'Priority class booking',
      'Advanced app features',
    ],
    cta: 'Join Pro',
    popular: true,
  },
  {
    name: 'Elite',
    price: { monthly: 25000, annual: 20000 },
    description: 'Concierge-level training for those who demand the best.',
    features: [
      'Everything in Pro',
      '8 PT sessions / month',
      'Custom meal plans',
      'Body composition analysis',
      'Recovery suite access',
      'Unlimited guest passes',
      'VIP locker assignment',
      'Exclusive elite events',
    ],
    cta: 'Go Elite',
    popular: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-28 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">Simple & Transparent</p>
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-5xl md:text-6xl text-white leading-none mb-4"
          >
            MEMBERSHIP PLANS
          </h2>
          <p className="text-[#888888] max-w-xl mx-auto mb-8">
            No hidden fees. Cancel anytime. Choose the plan that fits your goals.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                !annual ? 'bg-[#FF5722] text-white shadow-lg' : 'text-[#888888] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                annual ? 'bg-[#FF5722] text-white shadow-lg' : 'text-[#888888] hover:text-white'
              }`}
            >
              Annual
              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#FF5722]/10 to-[#1A1A1A] border-[#FF5722]/60 shadow-2xl shadow-[#FF5722]/10 scale-105'
                  : 'bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#FF5722]/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 bg-[#FF5722] text-white text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full shadow-lg">
                    <Zap size={12} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-[#888888] text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1.5">
                  <span className="text-[#FF5722] text-sm font-semibold mb-1">Rs.</span>
                  <span
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    className="text-5xl text-white leading-none"
                  >
                    {(annual ? plan.price.annual : plan.price.monthly).toLocaleString()}
                  </span>
                  <span className="text-[#888888] text-sm mb-1">/mo</span>
                </div>
                {annual && (
                  <p className="text-green-400 text-xs mt-1">Billed annually · Save Rs. {((plan.price.monthly - plan.price.annual) * 12).toLocaleString()}/yr</p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="text-[#FF5722] mt-0.5 shrink-0" />
                    <span className="text-[#CCCCCC]">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  toast.success(`${plan.name} plan selected! Fill out the form below to start.`);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 ${
                  plan.popular
                    ? 'bg-[#FF5722] hover:bg-[#FF7043] text-white shadow-lg shadow-[#FF5722]/30'
                    : 'bg-[#2A2A2A] hover:bg-[#FF5722]/10 hover:border-[#FF5722]/40 border border-[#3A3A3A] text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-[#555555] text-sm mt-10">
          🔒 All plans include a 7-day free trial · No credit card required to start
        </p>
      </div>
    </section>
  );
}
