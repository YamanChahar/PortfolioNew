export default function SectionShell({ children, className = '', id }) {
  return (
    <div id={id} className={`section-frame ${className}`}>
      <div className="section-inner">
        <div className="side-rail" aria-hidden="true" />
        <div className="section-content">{children}</div>
        <div className="side-rail" aria-hidden="true" />
      </div>
    </div>
  );
}
