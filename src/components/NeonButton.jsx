export default function NeonButton({
  children,
  className = "",
  disabled = false,
  variant = "cyan",
  ...props
}) {
  const variantClass =
    variant === "pink"
      ? "from-fuchsia-500 to-pink-500 shadow-magenta"
      : "from-cyan-400 to-sky-500 shadow-neon";

  return (
    <button
      disabled={disabled}
      className={`title-font rounded-2xl bg-gradient-to-r px-5 py-3 text-sm font-bold uppercase tracking-[0.25em] text-slate-950 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
