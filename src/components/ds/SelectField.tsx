import type {
  ReactNode,
  ChangeEvent,
} from "react";

import {
  ChevronDown,
} from "lucide-react";

import { DelayedTooltip } from "../DelayedTooltip";

type Props = {
  layer: number;
  label: string;
  tooltip?: string;
  value: string;
  onChange: (
    e: ChangeEvent<HTMLSelectElement>
  ) => void;
  children: ReactNode;
};

export function SelectField({
  label,
  tooltip,
  value,
  onChange,
  children,
}: Props) {

  return (
    <div className="flex flex-col gap-4">

      {/* LABEL */}
      <DelayedTooltip
        content={
          tooltip ?? ""
        }
        delayMs={500}
      >

        <label
          className="
            cursor-help

            text-[15px]
            font-semibold
            tracking-[0.01em]

            text-gray-200
          "
        >
          {label}
        </label>

      </DelayedTooltip>

      {/* SELECT WRAPPER */}
      <div className="relative">

        {/* ICON */}
        <div
          className="
            pointer-events-none

            absolute
            right-4
            top-1/2
            z-10

            -translate-y-1/2

            text-gray-400
          "
        >

          <ChevronDown size={18} />

        </div>

        {/* SELECT */}
        <select
          value={value}
          onChange={onChange}

          className="
            h-12
            w-full

            appearance-none

            rounded-md

            border
            border-white/10

            bg-[#0f172a]/95

            px-4
            pr-12

            text-[15px]
            font-medium

            text-white

            shadow-[0_6px_18px_rgba(0,0,0,0.12)]

            outline-none

            transition-all
            duration-200

            hover:border-white/15

            focus:border-cyan-400/30
            focus:bg-[#111c34]

            focus:shadow-[0_0_18px_rgba(34,211,238,0.08)]
          "
        >

          {children}

        </select>
      </div>
    </div>
  );
}