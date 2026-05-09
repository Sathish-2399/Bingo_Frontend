export default function GlassCard({ className = "", children }) {
  return <div className={`glass-panel rounded-[28px] shadow-neon ${className}`}>{children}</div>;
}
