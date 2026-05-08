import { DelayedTooltip } from "../DelayedTooltip";

type Props = {
  layer: number;
  label: string;
  tooltip?: string;
  valueDisplay?: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
};

export function SliderField({
  label,
  tooltip,
  valueDisplay,
  min,
  max,
  step,
  value,
  onChange,
}: Props) {

  return (
    <div className="flex flex-col gap-3">

      {/* TOP */}
      <div className="flex items-center justify-between gap-4">

        <DelayedTooltip
          content={tooltip ?? ""}
          delayMs={500}
        >

          <label className="text-lg font-semibold text-white">
            {label}
          </label>
        </DelayedTooltip>

        {valueDisplay ? (
          <span className="text-lg font-bold text-cyan-300">
            {valueDisplay}
          </span>
        ) : null}
      </div>

      {/* RANGE */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className="
          h-2
          cursor-pointer
          appearance-none
          rounded-full
          bg-white/10
          accent-cyan-400
        "
      />
    </div>
  );
}