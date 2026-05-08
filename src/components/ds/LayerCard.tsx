import type { ReactNode } from "react";

import { motion } from "framer-motion";

import { getLayerDesign } from "../../lib/layerDesign";

type Props = {
  layer: number;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function LayerCard({
  layer,
  children,
  className = "",
  contentClassName = "p-8 max-md:p-6",
}: Props) {

  const t =
    getLayerDesign(layer);

  return (
    <motion.div
      whileHover={{
        y: -2,
      }}

      transition={{
        duration: 0.2,
      }}

      className={`
        relative
        overflow-hidden

        rounded-md

        border
        border-white/10

        bg-[#111827]/92

        shadow-[0_8px_30px_rgba(0,0,0,0.18)]

        backdrop-blur-md

        transition-all
        duration-300

        hover:border-white/15
        hover:shadow-[0_12px_36px_rgba(0,0,0,0.22)]

        ${className}
      `}
    >

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            right-0
            top-0
            h-36
            w-36
            opacity-15
            blur-[85px]
          "
          style={{
            background: t.accent,
          }}
        />
      </div>

      {/* TOP ACCENT BAR */}
      <div
        className="relative z-10 h-[4px] w-full"
        style={{
          background: `linear-gradient(90deg, ${t.accent}, ${t.soft})`,
        }}
      />

      {/* MAIN CONTENT */}
      <div
        className={`
          relative
          z-10

          ${contentClassName}
        `}
      >
        {children}
      </div>
    </motion.div>
  );
}