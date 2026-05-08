import type {
  ReactNode,
} from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function SectionTitle({
  children,
  className = "",
}: Props) {

  return (
    <div
      className={`
        flex
        items-center
        gap-4

        ${className}
      `}
    >

      {/* LEFT ACCENT */}
      <div
        className="
          h-6
          w-[4px]

          rounded-sm

          bg-cyan-400/80

          shadow-[0_0_12px_rgba(34,211,238,0.35)]
        "
      />

      {/* TITLE */}
      <h3
        className="
          text-[26px]
          font-black

          tracking-tight

          text-white
        "
      >
        {children}
      </h3>

      {/* LINE EXTENSION */}
      <div
        className="
          h-px
          flex-1

          bg-gradient-to-r
          from-white/10
          to-transparent
        "
      />
    </div>
  );
}