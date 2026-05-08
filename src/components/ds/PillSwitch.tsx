import type {
  CSSProperties,
} from "react";

type Props = {
  checked: boolean;
  onChange: (v: boolean) => void;
  accent: string;
  id?: string;
  "aria-label"?: string;
};

/*
  Rectangular modern toggle switch
  aligned with updated simulator UI
*/

export function PillSwitch({
  checked,
  onChange,
  accent,
  id,
  "aria-label": ariaLabel,
}: Props) {

  const style:
    CSSProperties & {
      "--accent"?: string;
    } = {

    backgroundColor:
      checked
        ? `${accent}22`
        : "rgba(255,255,255,0.06)",

    borderColor:
      checked
        ? `${accent}55`
        : "rgba(255,255,255,0.08)",

    "--accent":
      accent,
  };

  return (
    <button
      id={id}

      type="button"

      role="switch"

      aria-checked={
        checked
      }

      aria-label={
        ariaLabel
      }

      onClick={() =>
        onChange(!checked)
      }

      className="
        relative

        h-8
        w-[62px]

        shrink-0

        rounded-md

        border

        transition-all
        duration-200
        ease-out

        shadow-[0_4px_14px_rgba(0,0,0,0.12)]

        focus-visible:outline-none

        focus-visible:ring-[3px]

        focus-visible:ring-[color:var(--accent)]

        focus-visible:ring-offset-2

        focus-visible:ring-offset-[#0b1020]
      "

      style={style}
    >

      {/* TRACK GLOW */}
      <div
        className={`
          absolute
          inset-0

          rounded-md

          transition-opacity
          duration-200

          ${
            checked
              ? "opacity-100"
              : "opacity-0"
          }
        `}
        style={{
          background: `linear-gradient(90deg, ${accent}22, transparent)`,
        }}
      />

      {/* SWITCH KNOB */}
      <span
        className={`
          absolute
          top-1

          flex
          h-6
          w-6

          items-center
          justify-center

          rounded-sm

          bg-white

          shadow-[0_2px_8px_rgba(0,0,0,0.18)]

          transition-all
          duration-200
          ease-out

          ${
            checked
              ? "right-1"
              : "left-1"
          }
        `}
      >

        {/* INNER DOT */}
        <span
          className={`
            h-2
            w-2

            rounded-full

            transition-all
            duration-200

            ${
              checked
                ? "opacity-100"
                : "opacity-40"
            }
          `}
          style={{
            background:
              checked
                ? accent
                : "#94a3b8",
          }}
        />
      </span>
    </button>
  );
}