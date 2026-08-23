import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 max-w-2xl",
        centered && "mx-auto text-center",
        light ? "text-white" : "text-gray-900"
      )}
    >
      <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A843]">
        {title}
      </span>
      <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-5 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#D4A843] to-transparent",
          centered && "mx-auto"
        )}
      />
    </div>
  );
}
