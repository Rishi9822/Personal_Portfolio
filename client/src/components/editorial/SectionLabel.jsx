export default function SectionLabel({ index, label, className = "" }) {
  return (
    <p className={`ed-label ${className}`}>
      <span>({index})</span>
      <span aria-hidden="true">—</span>
      <span>{label}</span>
    </p>
  );
}
