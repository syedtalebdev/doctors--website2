import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading';

const HOURS = [
  { day: 'Mon – Fri', time: '10:00 AM – 1:00 PM · 5:00 PM – 8:00 PM' },
  { day: 'Saturday', time: '10:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed (emergencies via hospital)' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Contact"
          title="Plan your visit"
          description="Walk-in consultations are accepted on weekdays. For confirmed appointments and tele-consults, please call the clinic."
        />

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="card-surface p-6 sm:p-8">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mb-6">
              Contact Information
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent-light" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink mb-0.5">Clinic Address</div>
                  <div className="text-sm sm:text-[15px] text-ink-secondary leading-[1.6]">
                    Lilavati Hospital, A-791, Bandra Reclamation
                    <br />
                    Bandra (West), Mumbai — 400 050
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-accent-light" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink mb-0.5">Phone</div>
                  <a
                    href="tel:+919820011111"
                    className="text-sm sm:text-[15px] text-ink-secondary hover:text-accent-light transition-colors"
                  >
                    +91 98200 11111
                  </a>
                  <span className="text-sm text-ink-dim"> · </span>
                  <a
                    href="tel:+912226751111"
                    className="text-sm sm:text-[15px] text-ink-secondary hover:text-accent-light transition-colors"
                  >
                    022 2675 1111
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent-light" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink mb-0.5">Email</div>
                  <a
                    href="mailto:appointments@drvikramkhanna.in"
                    className="text-sm sm:text-[15px] text-ink-secondary hover:text-accent-light transition-colors break-all"
                  >
                    appointments@drvikramkhanna.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="card-surface p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <Clock className="w-5 h-5 text-accent-light" />
              <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
                Consultation Hours
              </h3>
            </div>

            <ul className="divide-y divide-ink-line">
              {HOURS.map((h) => (
                <li
                  key={h.day}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3 text-sm sm:text-[15px]"
                >
                  <span className="font-medium text-ink">{h.day}</span>
                  <span className="text-ink-secondary">{h.time}</span>
                </li>
              ))}
            </ul>

            <a
              href="tel:+919820011111"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-accent hover:bg-accent-light text-ink font-semibold tracking-[0.5px] px-6 py-3 rounded-md min-h-[44px] shadow-lg shadow-accent/30 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call to book
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
