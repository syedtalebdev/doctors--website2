import {
  Activity,
  Bone,
  HeartPulse,
  ScanLine,
  Stethoscope,
  Zap,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const GROUPS = [
  {
    icon: Bone,
    title: 'Joint Replacement',
    items: [
      'Total knee replacement',
      'Hip replacement',
      'Robotic-assisted surgery',
      'Revision arthroplasty',
      'Partial knee replacement',
    ],
  },
  {
    icon: Activity,
    title: 'Sports Medicine',
    items: [
      'ACL reconstruction',
      'Meniscus repair',
      'Rotator cuff surgery',
      'Cartilage restoration',
      'Return-to-play protocols',
    ],
  },
  {
    icon: ScanLine,
    title: 'Arthroscopy',
    items: [
      'Knee arthroscopy',
      'Shoulder arthroscopy',
      'Hip arthroscopy',
      'Ankle arthroscopy',
      'Diagnostic arthroscopy',
    ],
  },
  {
    icon: Zap,
    title: 'Trauma & Fracture Care',
    items: [
      'Complex fracture fixation',
      'Limb reconstruction',
      'Polytrauma management',
      'Pelvic & acetabular trauma',
      'Non-union & malunion',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Spine',
    items: [
      'Disc herniation (microdiscectomy)',
      'Spinal stenosis',
      'Sciatica management',
      'Minimally invasive spine surgery',
      'Conservative spine care',
    ],
  },
  {
    icon: Stethoscope,
    title: 'General Orthopedics',
    items: [
      'Arthritis & joint pain',
      'Tendonitis & bursitis',
      'Pediatric orthopedics',
      'Geriatric ortho care',
      'Second opinion consults',
    ],
  },
];

export default function Specialties() {
  return (
    <section id="specialties" className="bg-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Specialties"
          title="Areas of practice"
          description="A focused practice in adult orthopedics — diagnosis, surgery, and recovery, end to end."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GROUPS.map((g) => (
            <div key={g.title} className="card-surface p-6">
              <div className="w-12 h-12 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center mb-4">
                <g.icon className="w-6 h-6 text-accent-light" />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mb-3">
                {g.title}
              </h3>
              <ul className="space-y-1.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-2 text-sm sm:text-[15px] text-ink-secondary leading-[1.6]"
                  >
                    <span className="mt-2 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
