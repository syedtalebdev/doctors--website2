'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, Clock, Calendar, ArrowRight, Check } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    reason: 'consultation',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real deployment, this would post to an API route.
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-12 md:pt-20 pb-12 md:pb-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-6">— Get in touch</div>
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-8">
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-navy-950 leading-[0.95]">
                Let's talk
                <br />
                about your <span className="italic text-accent">health.</span>
              </h1>
            </div>
            <p className="md:col-span-4 text-navy-800/70 leading-relaxed">
              Whether you'd like to book a consultation with Dr. Iftekhar, ask a question, or
              simply learn more about how the practice works — we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Main content: form + info */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            {/* Form */}
            <div className="md:col-span-7 bg-cream border border-navy-900/10 rounded-3xl p-8 md:p-12">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8 text-cream" />
                  </div>
                  <h3 className="font-display text-3xl text-navy-950 mb-3">
                    Message received.
                  </h3>
                  <p className="text-navy-800/70">
                    Thank you, {form.name || 'we'}. We'll get back to you within one working
                    day. For urgent concerns, please call us directly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="font-display text-3xl md:text-4xl text-navy-950 mb-2">
                      Send a message
                    </h2>
                    <p className="text-navy-800/60 text-sm">
                      Fields marked with <span className="text-accent">*</span> are required.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-navy-700/70 mb-2">
                          Full name <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-0 py-3 bg-transparent border-b border-navy-900/20 focus:border-navy-950 outline-none transition text-navy-950"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-navy-700/70 mb-2">
                          Phone number <span className="text-accent">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-0 py-3 bg-transparent border-b border-navy-900/20 focus:border-navy-950 outline-none transition text-navy-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-navy-700/70 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-0 py-3 bg-transparent border-b border-navy-900/20 focus:border-navy-950 outline-none transition text-navy-950"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-navy-700/70 mb-3">
                        What can we help with? <span className="text-accent">*</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { v: 'consultation', l: 'Book consultation' },
                          { v: 'followup', l: 'Follow-up' },
                          { v: 'screening', l: 'Health screening' },
                          { v: 'other', l: 'Other inquiry' },
                        ].map((opt) => (
                          <button
                            key={opt.v}
                            type="button"
                            onClick={() => setForm({ ...form, reason: opt.v })}
                            className={`px-4 py-2 rounded-full text-sm border transition ${
                              form.reason === opt.v
                                ? 'bg-navy-950 text-cream border-navy-950'
                                : 'bg-transparent text-navy-800 border-navy-900/20 hover:border-navy-950'
                            }`}
                          >
                            {opt.l}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-navy-700/70 mb-2">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Briefly tell us what you'd like to discuss…"
                        className="w-full px-0 py-3 bg-transparent border-b border-navy-900/20 focus:border-navy-950 outline-none transition text-navy-950 resize-none placeholder:text-navy-700/40"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3 px-7 py-4 bg-navy-950 text-cream rounded-full hover:bg-accent transition-colors mt-4"
                    >
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">Send message</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Contact info */}
            <div className="md:col-span-5 space-y-6">
              {/* Address card */}
              <div className="relative bg-navy-950 text-cream rounded-3xl p-8 overflow-hidden">
                <div className="absolute -bottom-10 -right-10 font-display italic text-cream/[0.06] text-[160px] leading-none select-none pointer-events-none">
                  visit
                </div>
                <div className="relative">
                  <h3 className="font-display text-2xl mb-6">Visit the clinic</h3>
                  <ul className="space-y-5 text-sm">
                    <li className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                      <span className="text-cream/80">
                        Saba Clinic, Ground Floor,
                        <br />
                        Road No. 12, Banjara Hills,
                        <br />
                        Hyderabad 500034
                      </span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                      <a href="tel:+914023300000" className="text-cream/80 hover:text-cream">
                        +91 40 2330 0000
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                      <a
                        href="mailto:hello@sabaclinic.in"
                        className="text-cream/80 hover:text-cream"
                      >
                        hello@sabaclinic.in
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Hours card */}
              <div className="bg-sand rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-5 h-5 text-accent" />
                  <h3 className="font-display text-2xl text-navy-950">Clinic hours</h3>
                </div>
                <ul className="space-y-3 text-sm">
                  {[
                    { d: 'Monday – Friday', t: '9:00 AM – 8:00 PM' },
                    { d: 'Saturday', t: '9:00 AM – 6:00 PM' },
                    { d: 'Sunday', t: '10:00 AM – 2:00 PM' },
                    { d: 'Public Holidays', t: 'By appointment' },
                  ].map((row) => (
                    <li
                      key={row.d}
                      className="flex justify-between border-b border-navy-900/10 pb-3 last:border-0"
                    >
                      <span className="text-navy-800/80">{row.d}</span>
                      <span className="text-navy-950 font-medium">{row.t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency note */}
              <div className="border border-accent/40 bg-accent/5 rounded-3xl p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-accent mb-2">
                  Emergencies
                </div>
                <p className="text-sm text-navy-800/80 leading-relaxed">
                  Saba Clinic does not handle medical emergencies. For urgent care, please
                  call <strong className="text-navy-950">102</strong> or visit your nearest
                  hospital emergency department.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="relative aspect-[16/7] md:aspect-[16/5] rounded-3xl overflow-hidden border border-navy-900/10">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=78.39%2C17.40%2C78.43%2C17.43&layer=mapnik&marker=17.4126%2C78.4071"
              className="w-full h-full"
              title="Saba Clinic Location"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
