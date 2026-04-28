type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: Props) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
      {eyebrow && (
        <span className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-accent-light mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-ink mb-3">
        {title}
      </h2>
      <div
        className={`h-1 w-14 rounded-full bg-gradient-to-r from-accent to-accent-light ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
      {description && (
        <p className="text-base sm:text-lg text-ink-secondary leading-[1.7] mt-4">
          {description}
        </p>
      )}
    </div>
  );
}
