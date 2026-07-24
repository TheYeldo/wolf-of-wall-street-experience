interface SectionLabelProps {
  chapter: string;
  children: React.ReactNode;
  tone?: "light" | "dark" | "danger";
}

export function SectionLabel({ chapter, children, tone = "light" }: SectionLabelProps) {
  return (
    <div className={`section-label section-label--${tone}`}>
      <span aria-hidden="true">{chapter}</span>
      <span className="section-label__line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
