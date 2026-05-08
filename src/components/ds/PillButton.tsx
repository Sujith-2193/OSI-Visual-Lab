import type {
  CSSProperties,
  ReactNode,
} from "react";

import { motion } from "framer-motion";

type Variant =
  | "primary"
  | "secondary"
  | "danger";

type Props = {
  variant?: Variant;
  accent: string;
  accentHover: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
};

export function PillButton({
  variant = "primary",
  accent,
  accentHover,
  children,
  className = "",
  disabled,
  onClick,
}: Props) {

  const base = `
    inline-flex
    h-12
    min-h-[48px]

    items-center
    justify-center

    rounded-md

    px-6

    text-[15px]
    font-semibold
    tracking-[0.01em]

    transition-all
    duration-200

    border

    focus-visible:outline-none
    focus-visible:ring-[3px]
    focus-visible:ring-offset-2
    focus-visible:ring-offset-[#0b1020]

    disabled:cursor-not-allowed
    disabled:opacity-40
  `;

  /* DANGER */

  if (variant === "danger") {

    return (
      <motion.button
        type="button"

        whileHover={{
          y:
            disabled ? 0 : -1,
        }}

        whileTap={{
          scale:
            disabled ? 1 : 0.98,
        }}

        disabled={disabled}

        onClick={onClick}

        className={`
          ${base}

          border-red-400/20

          bg-red-500/[0.08]

          text-red-300

          hover:bg-red-500/[0.14]
          hover:border-red-400/30

          shadow-[0_0_20px_rgba(248,113,113,0.06)]

          ${className}
        `}
      >
        {children}
      </motion.button>
    );
  }

  /* SECONDARY */

  if (variant === "secondary") {

    return (
      <motion.button
        type="button"

        whileHover={{
          y:
            disabled ? 0 : -1,
        }}

        whileTap={{
          scale:
            disabled ? 1 : 0.98,
        }}

        disabled={disabled}

        onClick={onClick}

        className={`
          ${base}

          bg-white/[0.03]

          hover:bg-white/[0.05]

          shadow-[0_0_18px_rgba(255,255,255,0.02)]

          ${className}
        `}

        style={
          {
            borderColor: `${accent}40`,

            color: accent,

            "--tw-ring-color":
              accent,
          } as CSSProperties
        }
      >
        {children}
      </motion.button>
    );
  }

  /* PRIMARY */

  return (
    <motion.button
      type="button"

      whileHover={{
        y:
          disabled ? 0 : -1,
      }}

      whileTap={{
        scale:
          disabled ? 1 : 0.98,
      }}

      disabled={disabled}

      onClick={onClick}

      className={`
        ${base}

        text-white

        border-transparent

        shadow-[0_8px_24px_rgba(0,0,0,0.18)]

        ${className}
      `}

      style={{
        backgroundColor:
          accent,
      }}

      onMouseEnter={(e) => {

        if (!disabled) {

          (
            e.currentTarget as HTMLButtonElement
          ).style.backgroundColor =
            accentHover;
        }
      }}

      onMouseLeave={(e) => {

        if (!disabled) {

          (
            e.currentTarget as HTMLButtonElement
          ).style.backgroundColor =
            accent;
        }
      }}
    >
      {children}
    </motion.button>
  );
}