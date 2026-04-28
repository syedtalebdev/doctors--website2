import { Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';

const ROLES = [
  {
    period: '2017 – Present',
    role: 'Senior Consultant Orthopedic Surgeon',
    org: 'Lilavati Hospital, Mumbai',
    points: [
      'Lead the joint replacement and arthroscopy programme',
      '8,500+ surgeries performed, including 2,400+ joint replacements',
      'Robotic-assisted knee replacement programme launched 2021',
      'Mentor for orthopedic registrars and visiting fellows',
    ],
  },
  {
    period: '2013 – 2017',
    role: 'Consultant Orthopedic Surgeon',
    org: 'Kokilaben Dhirubhai Ambani Hospital, Mumbai',
    points: [
      'Built the sports medicine and arthroscopy unit',
      'Team doctor for the Mumbai marathon (2014 – 2017)',
      'Co-investigator on two multicentre arthroplasty trials',
    ],
  },
  {
    period: '2011 – 2013',
    role: 'Joint Replacement Fellow',
    org: 'Mayo Clinic, Rochester, USA',
    points: [
      'Subspecialty training in primary and revision arthroplasty',
      'Published 6 peer-reviewed papers in JBJS and AJSM',
      'Hands-on training in robotic and computer-navigated surgery',
    ],
  },
  {
    period: '2008 – 2011',
    role: 'Senior Resident, Orthopedic Surgery',
    org: 'AIIMS, New Delhi',
    points: [
      'Three-year residency · top of class in MS Orthopaedics',
      'Trauma & polytrauma management at India\'s busiest trauma centre',
      'Best Outgoing Resident, 2011',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-bg-deep border-y border-ink-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Career"
          title="Where I've practiced"
          description="Seventeen years across India's leading institutions and a US fellowship."
        />

        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="absolute left-[7px] sm:left-2 top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent/40 to-transparent hidden sm:block" />

          <div className="space-y-5 sm:space-y-6">
            {ROLES.map((r) => (
              <div
                key={r.role}
                className="relative card-surface p-5 sm:p-6 lg:p-7 sm:ml-10"
              >
                {/* Dot */}
                <span className="absolute -left-[9px] sm:-left-[42px] top-7 sm:top-8 w-4 h-4 rounded-full bg-accent border-4 border-bg-deep hidden sm:block" />

                <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8">
                  <div className="lg:w-56 flex-shrink-0 mb-3 lg:mb-0">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-accent-light bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-md">
                      <Briefcase className="w-3.5 h-3.5" />
                      {r.period}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mb-0.5">
                      {r.role}
                    </h3>
                    <p className="text-ink-secondary mb-3 text-[15px]">{r.org}</p>
                    <ul className="space-y-1.5">
                      {r.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-sm sm:text-[15px] text-ink-secondary leading-[1.6]"
                        >
                          <span className="mt-2 w-1 h-1 rounded-full bg-ink-dim flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
