interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  theme = "light",
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-12 border-b border-current/10"
      style={{ borderColor: isDark ? "#262626" : "#E5E5E5" }}
    >
      <div className="lg:col-span-4 flex items-start gap-3">
        <span className="font-mono text-xs tracking-widest uppercase px-2 py-1 border border-[#B45309] text-[#B45309]">
          {index}
        </span>
        <span
          className={`font-mono text-xs tracking-widest uppercase pt-1.5 ${
            isDark ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          {label}
        </span>
      </div>
      <div className="lg:col-span-8 space-y-4">
        <h2
          className={`font-gilroy text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] ${
            isDark ? "text-white" : "text-[#0A0A0A]"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`font-jura text-base sm:text-lg leading-relaxed max-w-2xl ${
              isDark ? "text-neutral-400" : "text-neutral-600"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
