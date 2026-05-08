import { motion, AnimatePresence } from "framer-motion";
import { computeDownstreamWarnings } from "../store/simulatorStore";
import { useSimulatorStore } from "../store/simulatorStore";
import { DelayedTooltip } from "./DelayedTooltip";

type Props = {
  filterLayer?: number;
};

export function DownstreamAlerts({
  filterLayer,
}: Props) {

  const application =
    useSimulatorStore(
      (s) => s.application
    );

  const all =
    computeDownstreamWarnings(
      application
    );

  const warnings =
    filterLayer
      ? all.filter(
          (w) =>
            w.targetLayer ===
            filterLayer
        )
      : all;

  if (
    warnings.length === 0
  ) {
    return null;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.25,
      }}

      className="relative overflow-hidden rounded-[28px] border border-amber-400/20 bg-[#120d05]/90 p-6 shadow-[0_0_35px_rgba(251,191,36,0.08)] backdrop-blur-xl"
    >

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-amber-400/10 blur-[90px]" />

        <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-orange-500/10 blur-[90px]" />
      </div>

      {/* HEADER */}
      <div className="relative z-10 mb-5 flex items-center gap-4">

        {/* PULSE ICON */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.8, 1, 0.8],
          }}

          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}

          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 shadow-[0_0_25px_rgba(251,191,36,0.15)]"
        >

          <span className="text-xl text-amber-300">
            ⚠
          </span>
        </motion.div>

        <div>

          <DelayedTooltip
            content="Application layer behavior affects transport, routing, frame handling and physical transmission across the stack."
            delayMs={500}
          >

            <h3 className="cursor-default text-xl font-black tracking-tight text-amber-200">
              Downstream Layer Impact
            </h3>
          </DelayedTooltip>

          <p className="mt-1 text-sm text-amber-100/60">
            Real-time propagation analysis across the OSI stack
          </p>
        </div>
      </div>

      {/* ALERT LIST */}
      <div className="relative z-10 flex flex-col gap-4">

        <AnimatePresence>

          {warnings.map(
            (w, i) => (
              <motion.div
                key={w.message}

                initial={{
                  opacity: 0,
                  x: -12,
                }}

                animate={{
                  opacity: 1,
                  x: 0,
                }}

                exit={{
                  opacity: 0,
                  x: 12,
                }}

                transition={{
                  delay:
                    i * 0.05,
                }}

                whileHover={{
                  scale: 1.01,
                  y: -2,
                }}

                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-lg transition-all duration-300 hover:border-amber-400/20 hover:bg-amber-400/[0.04]"
              >

                {/* GLOW */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">

                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400/[0.03] via-orange-400/[0.02] to-pink-400/[0.03]" />
                </div>

                <div className="relative z-10 flex items-start gap-4">

                  {/* LAYER BADGE */}
                  <motion.div
                    whileHover={{
                      rotate: 4,
                      scale: 1.08,
                    }}

                    className="flex h-12 min-w-[48px] items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 font-black text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.08)]"
                  >

                    L
                    {
                      w.targetLayer
                    }
                  </motion.div>

                  {/* CONTENT */}
                  <div className="flex-1">

                    <div className="mb-2 flex items-center gap-2">

                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                        Impact Detected
                      </span>

                      <div className="h-[1px] flex-1 bg-gradient-to-r from-amber-400/40 to-transparent" />
                    </div>

                    <p className="text-[15px] leading-relaxed text-gray-300">
                      {w.message}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER */}
      <div className="relative z-10 mt-5 border-t border-white/10 pt-4">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <span className="text-xs uppercase tracking-[0.2em] text-amber-300/70">
            Live Dependency Analysis
          </span>

          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
            }}

            transition={{
              duration: 2,
              repeat: Infinity,
            }}

            className="flex items-center gap-2 text-xs text-green-300"
          >

            <div className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.9)]" />

            Monitoring Active
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}