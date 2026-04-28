import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';

const EDUCATION = [
  {
    year: '2011 – 2013',
    degree: 'Joint Replacement Fellowship',
    institution: 'Mayo Clinic, Rochester, USA',
    detail: 'Subspecialty training in primary and revision arthroplasty under Dr. Mark Pagnano',
  },
  {
    year: '2008 – 2011',
    degree: 'MS (Orthopaedics)',
    institution: 'AIIMS, New Delhi',
    detail: 'Best Outgoing Resident · Gold Medal in Trauma',
  },
  {
    year: '2002 – 2007',
    degree: 'MBBS',
    institution: 'Grant Medical College & JJ Hospital, Mumbai',
    detail: 'University Rank 4 · Distinction in Surgery and Anatomy',
  },
];

const CERTIFICATIONS = [
  'Diplomate of National Board (DNB), Orthopaedic Surgery',
  'Member, Indian Orthopaedic Association (IOA)',
  'Member, Indian Arthroscopy Society (IAS)',
  'Fellow, AO Trauma — Spine & Recon',
  'Mako Robotic-Arm Assisted Surgery — Certified Surgeon',
];

export default function Education() {
  return (
    <section id="education" className="bg-bg-deep border-y border-ink-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Education"
          title="Where I trained"
        />

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-4">
            {EDUCATION.map((e) => (
              <div key={e.degree} className="card-surface p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-accent-light" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
                        {e.degree}
                      </h3>
                      <span className="text-sm font-medium text-accent-light">{e.year}</span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-ink-secondary mb-1">
                      {e.institution}
                    </p>
                    <p className="text-sm text-ink-dim">{e.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card-surface p-5 sm:p-6">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mb-4">
              Memberships &amp; Certifications
            </h3>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 text-sm sm:text-[15px] text-ink-secondary leading-[1.6]"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
