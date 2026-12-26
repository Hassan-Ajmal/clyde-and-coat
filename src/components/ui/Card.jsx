export default function Card({ className = '', children }) {
  return (
    <div className={`rounded-card border border-line bg-surface p-6 sm:p-7 ${className}`}>{children}</div>
  )
}
