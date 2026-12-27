export default function CommonCard({ children, className = "" }) {
  return <section className={`common-card ${className}`}>{children}</section>;
}