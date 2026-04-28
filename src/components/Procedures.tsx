import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const PROCEDURES = [
  {
    title: 'Robotic Total Knee Replacement',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&h=600&fit=crop&q=80',
    tags: ['Joint Replacement', 'Robotic'],
    desc: 'Pre-operative CT planning and intra-operative robotic guidance for sub-millimetre alignment and faster recovery.',
    duration: '60 – 90 min',
    stay: '1 – 2 nights',
  },
  {
    title: 'ACL Reconstruction',
    image:
      'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=900&h=600&fit=crop&q=80',
    tags: ['Sports Medicine', 'Arthroscopy'],
    desc: 'Arthroscopic ACL reconstruction with hamstring or quadriceps tendon graft. Return-to-play in 6 – 9 months.',
    duration: '90 min',
    stay: 'Day-care',
  },
  {
    title: 'Total Hip Replacement',
    image:
      'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=900&h=600&fit=crop&q=80',
    tags: ['Joint Replacement'],
    desc: 'Anterior or posterior approach with ceramic-on-poly bearings. Most patients walk the same day.',
    duration: '75 min',
    stay: '2 nights',
  },
  {
    title: 'Rotator Cuff Repair',
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=900&h=600&fit=crop&q=80',
    tags: ['Sports Medicine', 'Arthroscopy'],
    desc: 'All-arthroscopic double-row repair with biological augmentation where indicated. Sling for 4 – 6 weeks.',
    duration: '60 – 90 min',
    stay: 'Day-care',
  },
  {
    title: 'Microdiscectomy',
    image:
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&h=600&fit=crop&q=80',
    tags: ['Spine', 'Minimally Invasive'],
    desc: 'Minimally invasive removal of the herniated disc fragment for sciatica unresponsive to conservative care.',
    duration: '45 – 60 min',
    stay: '1 night',
  },
  {
    title: 'Complex Fracture Fixation',
    image:
      'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=900&h=600&fit=crop&q=80',
    tags: ['Trauma'],
    desc: 'Operative management of intra-articular and polytrauma fractures with locking plates, nails, or external fixators.',
    duration: 'Varies',
    stay: '2 – 5 nights',
  },
];

export default function Procedures() {
  return (
    <section id="procedures" className="bg-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Procedures"
          title="Common procedures performed"
          description="A few of the surgeries I perform regularly. Each plan is tailored — these are guidelines, not promises."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCEDURES.map((p) => (
            <article
              key={p.title}
              className="card-surface overflow-hidden group flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/30 to-transparent" />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-medium text-accent-light bg-accent/10 border border-accent/20 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mb-2 flex items-center gap-2">
                  {p.title}
                  <ArrowUpRight className="w-4 h-4 text-accent-light opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h3>

                <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.6] flex-1 mb-4">
                  {p.desc}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-ink-line text-xs">
                  <span className="text-ink-dim">
                    <span className="text-ink-secondary font-medium">{p.duration}</span> · in OR
                  </span>
                  <span className="text-ink-secondary font-medium">{p.stay}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
