import Link from 'next/link';
import Image from 'next/image';
import {
  Stethoscope,
  HeartPulse,
  Syringe,
  Activity,
  Pill,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Consultation',
    desc: 'Thorough physical exams, diagnosis & ongoing care for everyday health concerns.',
  },
  {
    icon: HeartPulse,
    title: 'Chronic Care',
    desc: 'Long-term management for diabetes, hypertension, thyroid & cardiac conditions.',
  },
  {
    icon: Syringe,
    title: 'Vaccinations',
    desc: 'Adult & travel immunizations, flu shots, and preventive vaccine schedules.',
  },
  {
    icon: Activity,
    title: 'Health Screenings',
    desc: 'Comprehensive check-ups, ECG, blood work & age-appropriate preventive panels.',
  },
  {
    icon: Pill,
    title: 'Medication Review',
    desc: 'Careful prescription management, drug interaction checks, dosage optimization.',
  },
  {
    icon: ShieldCheck,
    title: 'Family Medicine',
    desc: 'Care for every age — paediatric advice, geriatric support, family wellness plans.',
  },
];

export default function ServicesPreview() {
  return (
    <section className="relative py-24 md:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="grid md:grid-cols-12 gap-8 mb-16 items-end">
          <div className="md:col-span-7">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
              — What he treats
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-navy-950 leading-[1.05]">
              Comprehensive care,
              <br />
              <span className="italic text-navy-700">grounded in</span> trust.
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="text-navy-800/70 leading-relaxed">
              From your first cold to managing a lifelong condition, Dr. Iftekhar offers a full
              spectrum of general medical services at Saba Clinic — under one calm, attentive
              roof.
            </p>
            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-2 text-navy-900 font-medium link-underline text-sm"
            >
              View all services
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy-900/10 border border-navy-900/10 rounded-3xl overflow-hidden">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group bg-cream p-8 md:p-10 hover:bg-sand transition-colors duration-500 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-navy-950 text-cream flex items-center justify-center group-hover:bg-accent transition-colors duration-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display italic text-3xl text-navy-900/15 group-hover:text-navy-900/40 transition-colors">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-navy-950 mb-3">{s.title}</h3>
                <p className="text-sm text-navy-800/70 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
