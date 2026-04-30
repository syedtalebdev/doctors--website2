import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Mehta',
    role: 'Patient since 2019',
    quote:
      'Dr. Iftekhar never makes you feel rushed. He sat with my 82-year-old father, explained every medication, and even called the next day to check in. Rare these days.',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Patient since 2021',
    quote:
      'I started seeing Dr. Iftekhar after years of hopping between specialists. The clarity, the follow-through, the honesty — it changed how I think about everyday healthcare.',
  },
  {
    name: 'Aisha Sheikh',
    role: 'Patient since 2017',
    quote:
      'My whole family sees Dr. Iftekhar — three generations under one roof. He somehow remembers everything about everyone. We genuinely trust him with our health.',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
            — In their words
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-navy-950 leading-[1.05] max-w-3xl mx-auto">
            Care, <span className="italic">remembered.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative bg-sand rounded-3xl p-8 lg:p-10 ${
                i === 1 ? 'md:translate-y-8 bg-navy-950 text-cream' : ''
              }`}
            >
              <Quote
                className={`w-10 h-10 mb-6 ${i === 1 ? 'text-accent' : 'text-accent'}`}
              />
              <p
                className={`font-display text-xl leading-snug mb-8 ${
                  i === 1 ? 'text-cream' : 'text-navy-950'
                }`}
              >
                "{t.quote}"
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-current/10">
                <div>
                  <div
                    className={`font-medium ${
                      i === 1 ? 'text-cream' : 'text-navy-950'
                    }`}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`text-xs uppercase tracking-wider mt-0.5 ${
                      i === 1 ? 'text-cream/60' : 'text-navy-700/60'
                    }`}
                  >
                    {t.role}
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 fill-current ${
                        i === 1 ? 'text-accent' : 'text-accent'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
