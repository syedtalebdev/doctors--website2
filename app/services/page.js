import Image from 'next/image';
import Link from 'next/link';
import {
  Stethoscope,
  HeartPulse,
  Syringe,
  Activity,
  Pill,
  ShieldCheck,
  Microscope,
  Users,
  Clock,
  ArrowRight,
} from 'lucide-react';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Services — Dr. Mohammed Mukhtar Iftekhar',
  description:
    'Explore the full range of medical services offered by Dr. Iftekhar at Saba Clinic — from general consultations and chronic care to vaccinations and preventive screenings.',
};

const detailedServices = [
  {
    icon: Stethoscope,
    title: 'General Consultation',
    items: [
      'Acute illness diagnosis & treatment',
      'Cough, cold, fever & infections',
      'Headache & migraine management',
      'Digestive complaints',
      'Skin & allergy concerns',
    ],
    image:
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: HeartPulse,
    title: 'Chronic Disease Management',
    items: [
      'Diabetes (Type 1 & Type 2)',
      'Hypertension & blood pressure care',
      'Thyroid disorders',
      'Cardiovascular risk monitoring',
      'Cholesterol management',
    ],
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: Activity,
    title: 'Preventive Health Screenings',
    items: [
      'Annual full-body check-ups',
      'ECG & cardiac screening',
      'Blood work & biochemistry panels',
      'Cancer screening referrals',
      'BMI & lifestyle assessment',
    ],
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: Syringe,
    title: 'Vaccinations & Immunization',
    items: [
      'Adult flu shots',
      'Tetanus & travel vaccines',
      'Hepatitis B vaccination',
      'HPV & shingles vaccines',
      'Custom travel immunization plans',
    ],
    image:
      'https://images.unsplash.com/photo-1632496839197-2dd2d27f7c3a?auto=format&fit=crop&w=1000&q=80',
  },
];

const additionalServices = [
  { icon: Pill, title: 'Medication Review', desc: 'Prescription audits, drug interactions.' },
  { icon: ShieldCheck, title: 'Family Medicine', desc: 'All-ages care, paediatric to senior.' },
  { icon: Microscope, title: 'Diagnostic Referrals', desc: 'Trusted lab & imaging partners.' },
  { icon: Users, title: 'Health Counselling', desc: 'Lifestyle, nutrition, stress guidance.' },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
            — What we treat
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-navy-950 leading-[0.95] max-w-5xl">
            Full-spectrum
            <br />
            general medicine,
            <br />
            <span className="italic text-accent">under one roof.</span>
          </h1>
          <div className="grid md:grid-cols-2 gap-12 mt-12">
            <p className="text-lg text-navy-800/80 leading-relaxed">
              Whether it's a sudden fever, a long-term condition, or just an annual check-up,
              Dr. Iftekhar offers comprehensive primary care tailored to your needs — all
              under one roof at Saba Clinic.
            </p>
            <div className="flex flex-wrap gap-3 items-start">
              {['Same-day visits', 'In-house ECG', 'Lab partnerships', 'Family plans'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 border border-navy-900/20 rounded-full text-xs uppercase tracking-wider text-navy-800/70"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed services */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-32">
          {detailedServices.map((service, i) => {
            const Icon = service.icon;
            const reverse = i % 2 === 1;
            return (
              <div
                key={service.title}
                className={`grid md:grid-cols-12 gap-10 items-center ${
                  reverse ? 'md:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div className="md:col-span-7 relative">
                  <div className="aspect-[4/3] relative rounded-3xl overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                  </div>
                  <span className="absolute -top-4 -left-4 md:-top-8 md:-left-8 font-display italic text-7xl md:text-9xl text-accent/40 select-none pointer-events-none">
                    0{i + 1}
                  </span>
                </div>

                <div className="md:col-span-5 md:px-6">
                  <div className="w-14 h-14 bg-navy-950 text-cream rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-4xl md:text-5xl text-navy-950 leading-tight mb-6">
                    {service.title}
                  </h3>
                  <ul className="space-y-3">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-navy-800/80 border-b border-navy-900/10 pb-3"
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Additional services */}
      <section className="py-20 md:py-28 bg-sand">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
            <div className="md:col-span-7">
              <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
                — Also available
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-navy-950 leading-tight">
                Beyond the basics.
              </h2>
            </div>
            <p className="md:col-span-5 text-navy-800/70 leading-relaxed">
              A few extra services that round out everyday care, available to all of Dr.
              Iftekhar's patients at no additional consultation fee.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalServices.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="bg-cream rounded-2xl p-7 hover:bg-navy-950 hover:text-cream transition-colors duration-500 group cursor-default"
                >
                  <Icon className="w-8 h-8 text-accent mb-5" />
                  <h3 className="font-display text-2xl text-navy-950 group-hover:text-cream mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-navy-800/70 group-hover:text-cream/70">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process / how a visit works */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
            — Your visit
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-navy-950 leading-tight max-w-3xl mb-16">
            How a visit with Dr. Iftekhar <span className="italic">flows</span>.
          </h2>

          <div className="grid md:grid-cols-4 gap-px bg-navy-900/10 border border-navy-900/10 rounded-3xl overflow-hidden">
            {[
              {
                step: '01',
                title: 'Book',
                desc: 'Call, WhatsApp, or use our online form to reserve your slot — same-day visits are common.',
              },
              {
                step: '02',
                title: 'Arrive',
                desc: 'A short check-in. Vitals taken by our nurse before your scheduled time.',
              },
              {
                step: '03',
                title: 'Consult',
                desc: 'Up to 30 minutes with Dr. Iftekhar — never rushed. All questions welcome.',
              },
              {
                step: '04',
                title: 'Follow-up',
                desc: 'Reports reviewed within hours. Personal call-backs for anything unclear.',
              },
            ].map((s) => (
              <div key={s.step} className="bg-cream p-8 md:p-10">
                <div className="font-display italic text-4xl text-accent mb-4">{s.step}</div>
                <h3 className="font-display text-2xl text-navy-950 mb-2">{s.title}</h3>
                <p className="text-sm text-navy-800/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
