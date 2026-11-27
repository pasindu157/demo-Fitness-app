import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const info = [
  { icon: MapPin, label: 'Address', value: 'No. 45, Dharmapala Mawatha, Colombo 07, Sri Lanka' },
  { icon: Phone, label: 'Phone', value: '+94 11 234 5678' },
  { icon: Mail, label: 'Email', value: 'hello@ironpeak.lk' },
  { icon: Clock, label: 'Hours', value: 'Open 24/7 — Every Day of the Year' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', plan: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-5xl md:text-6xl text-white leading-none mb-4"
          >
            JOIN IRONPEAK TODAY
          </h2>
          <p className="text-[#888888] max-w-xl mx-auto">
            Ready to transform your life? Drop us a message and our team will reach out within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info Panel */}
          <div>
            <div className="space-y-5 mb-10">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FF5722]/10 border border-[#FF5722]/20 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-[#FF5722]" />
                  </div>
                  <div>
                    <p className="text-[#888888] text-xs uppercase tracking-widest mb-1">{label}</p>
                    <p className="text-white font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-[#2A2A2A] h-64 bg-[#1A1A1A] flex items-center justify-center relative">
              <img
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&q=80"
                alt="Location"
                className="w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-14 h-14 bg-[#FF5722] rounded-full flex items-center justify-center shadow-2xl shadow-[#FF5722]/40 mb-3 animate-pulse">
                  <MapPin size={24} className="text-white" />
                </div>
                <p className="text-white font-semibold">IronPeak Gym</p>
                <p className="text-[#AAAAAA] text-sm">No. 45, Dharmapala Mawatha, Colombo 07</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-20 h-20 bg-[#FF5722]/10 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle size={40} className="text-[#FF5722]" />
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-4xl text-white mb-3">
                  MESSAGE SENT!
                </h3>
                <p className="text-[#AAAAAA] mb-6 max-w-xs">
                  Thank you, {form.name || 'friend'}! Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', plan: '', message: '' }); }}
                  className="bg-[#FF5722] hover:bg-[#FF7043] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-white font-bold text-xl mb-2">Start Your Free Trial</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#888888] text-xs uppercase tracking-widest block mb-2">Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Kamal Perera"
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#444444] focus:border-[#FF5722]/60 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[#888888] text-xs uppercase tracking-widest block mb-2">Phone</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+94 77 123 4567"
                      className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#444444] focus:border-[#FF5722]/60 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#888888] text-xs uppercase tracking-widest block mb-2">Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="kamal@example.lk"
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#444444] focus:border-[#FF5722]/60 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[#888888] text-xs uppercase tracking-widest block mb-2">Interested Plan</label>
                  <select
                    name="plan"
                    value={form.plan}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm focus:border-[#FF5722]/60 focus:outline-none transition-colors appearance-none"
                  >
                    <option value="" className="text-[#444444]">Select a plan...</option>
                    <option value="Starter">Starter — Rs. 7,500/mo</option>
                    <option value="Pro">Pro — Rs. 14,500/mo</option>
                    <option value="Elite">Elite — Rs. 25,000/mo</option>
                    <option value="Trial">Just the Free Trial</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#888888] text-xs uppercase tracking-widest block mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your fitness goals..."
                    className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm placeholder:text-[#444444] focus:border-[#FF5722]/60 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#FF5722] hover:bg-[#FF7043] text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#FF5722]/30"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
