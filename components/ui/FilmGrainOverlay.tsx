export function FilmGrainOverlay({ stronger = false }: { stronger?: boolean }) {
  return <div className={`film-grain${stronger ? " film-grain--strong" : ""}`} aria-hidden="true" />;
}
