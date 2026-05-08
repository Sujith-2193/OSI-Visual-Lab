import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { OSI_LAYERS } from "../../data/layers";
import { useSimulatorStore } from "../../store/simulatorStore";

export function LayerNavFooter() {
  const currentLayerIndex = useSimulatorStore(
    (s) => s.currentLayerIndex
  );

  const setCurrentLayerIndex = useSimulatorStore(
    (s) => s.setCurrentLayerIndex
  );

  const total = OSI_LAYERS.length;

  const canPrev = currentLayerIndex > 0;

  const canNext = currentLayerIndex < total - 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky bottom-0 z-30 rounded-[30px] border border-white/10 bg-[#071120]/80 p-5 backdrop-blur-2xl"
    >

      <div className="flex flex-wrap items-center justify-between gap-5">

        {/* Previous */}
        <NavButton
          disabled={!canPrev}
          icon={<ChevronLeft size={18} />}
          label="Previous Layer"
          onClick={() =>
            setCurrentLayerIndex(currentLayerIndex - 1)
          }
        />

        {/* Layer Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">

          {OSI_LAYERS.map((layer, i) => {

            const active =
              i === currentLayerIndex;

            return (
              <motion.button
                key={layer.number}

                whileHover={{
                  scale: 1.06,
                }}

                whileTap={{
                  scale: 0.96,
                }}

                onClick={() =>
                  setCurrentLayerIndex(i)
                }

                className={`
                  rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300

                  ${
                    active
                      ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-[0_0_25px_rgba(34,211,238,0.35)]"
                      : "border border-white/10 bg-white/[0.03] text-gray-300 hover:border-cyan-400/20"
                  }
                `}
              >
                L{layer.number}
              </motion.button>
            );
          })}
        </div>

        {/* Next */}
        <NavButton
          disabled={!canNext}
          icon={<ChevronRight size={18} />}
          label="Next Layer"
          reverse
          onClick={() =>
            setCurrentLayerIndex(currentLayerIndex + 1)
          }
        />
      </div>
    </motion.div>
  );
}

function NavButton({
  icon,
  label,
  disabled,
  reverse,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
  reverse?: boolean;
  onClick: () => void;
}) {

  return (
    <motion.button
      whileHover={{
        scale: disabled ? 1 : 1.04,
      }}

      whileTap={{
        scale: disabled ? 1 : 0.96,
      }}

      disabled={disabled}

      onClick={onClick}

      className={`
        inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-all duration-300

        hover:border-cyan-400/20
        hover:bg-cyan-400/[0.05]

        disabled:opacity-30
        disabled:cursor-not-allowed
      `}
    >

      {!reverse && icon}

      {label}

      {reverse && icon}
    </motion.button>
  );
}