export function SectionHeader({ number, title, rightSlot }) {
  return (
    <div className="reveal mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-(--color-line) pb-5">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-(--color-accent)">{number}</span>
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
          {title}
        </h2>
      </div>
      {rightSlot ? <div>{rightSlot}</div> : null}
    </div>
  );
}
