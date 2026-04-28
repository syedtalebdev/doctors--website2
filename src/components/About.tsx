import SectionHeading from './SectionHeading';

const STATS = [
  { value: '17+', label: 'Years of practice' },
  { value: '8,500+', label: 'Surgeries performed' },
  { value: '15K+', label: 'Patients treated' },
  { value: '40+', label: 'Research publications' },
];

export default function About() {
  return (
    <section id="about" className="bg-bg-deep border-y border-ink-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="About Me"
          title="Restoring movement, restoring life."
          description="Senior consultant orthopedic surgeon at Lilavati Hospital, Mumbai. I treat the full spectrum of musculoskeletal conditions — from sports injuries and arthritis to complex trauma and joint replacement."
        />

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          <div className="lg:col-span-2 card-surface p-6 sm:p-8">
            <p className="text-base sm:text-lg text-ink-secondary leading-[1.7] mb-5">
              I trained in orthopedic surgery at AIIMS New Delhi and completed an
              advanced fellowship in joint replacement at the{' '}
              <span className="text-ink font-semibold">Mayo Clinic, USA</span>. My
              practice is built on a single belief: surgery should be the last option,
              and when it is needed, it should be precise, minimally invasive, and
              evidence-based.
            </p>
            <p className="text-base sm:text-lg text-ink-secondary leading-[1.7]">
              I work closely with each patient to design a treatment plan that fits
              their lifestyle — whether that is returning to competitive sport, walking
              pain-free with grandchildren, or simply sleeping through the night
              without back pain. Every plan starts with listening.
            </p>
          </div>

          <div className="card-surface p-6 sm:p-8 flex flex-col justify-center">
            <div className="text-xs uppercase tracking-[0.2em] text-accent-light font-medium mb-4">
              Quick Snapshot
            </div>
            <ul className="space-y-3">
              {[
                'MS (Orthopaedics), AIIMS New Delhi',
                'Fellowship — Mayo Clinic, USA',
                'Member, Indian Orthopaedic Association',
                'Lilavati Hospital, Mumbai',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="card-surface p-5 text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold text-accent-light mb-1">
                {s.value}
              </div>
              <div className="text-xs sm:text-[13px] text-ink-secondary font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
