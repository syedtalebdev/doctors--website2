export default function Footer() {
  return (
    <footer className="bg-bg-deep border-t border-ink-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] sm:text-sm text-ink-dim">
          <div>
            © {new Date().getFullYear()} Dr. Vikram Khanna. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <a href="#about" className="hover:text-accent-light transition-colors">About</a>
            <a href="#specialties" className="hover:text-accent-light transition-colors">Specialties</a>
            <a href="#contact" className="hover:text-accent-light transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
