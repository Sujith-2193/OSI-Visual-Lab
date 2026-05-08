import { motion } from "framer-motion";
import { OSI_LAYERS } from "../data/layers";
import { useSimulatorStore } from "../store/simulatorStore";
import { LayerByIndex } from "./LayerByIndex";

export function CompareLayersPanel() {
  const compareMode = useSimulatorStore((s) => s.compareMode);

  const left = useSimulatorStore((s) => s.compareLeftIndex);
  const right = useSimulatorStore((s) => s.compareRightIndex);

  const setLeft = useSimulatorStore((s) => s.setCompareLeftIndex);
  const setRight = useSimulatorStore((s) => s.setCompareRightIndex);

  if (!compareMode) return null;

  const layerLeft = OSI_LAYERS[left];
  const layerRight = OSI_LAYERS[right];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[32px] border border-cyan-400/10 bg-white/[0.04] p-8 backdrop-blur-2xl"
    >

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">

          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-cyan-300">
              Layer Comparison
            </p>

            <h2 className="text-3xl font-black text-white">
              Compare OSI Layers
            </h2>

            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-400">
              Analyze responsibilities, protocols, transformations and behaviors
              between two OSI layers in real time.
            </p>
          </div>

          {/* Live Badge */}
          <div className="flex items-center gap-3 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-sm text-green-300">
            <div className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.9)] animate-pulse" />
            Live Compare
          </div>
        </div>

        {/* Controls */}
        <div className="mb-8 grid gap-5 md:grid-cols-2">

          {/* Layer A */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.05] p-5 backdrop-blur-xl"
          >
            <label className="mb-3 block text-sm font-semibold uppercase tracking-wider text-cyan-300">
              Layer A
            </label>

            <select
              value={left}
              onChange={(e) => setLeft(Number(e.target.value))}
              className="w-full rounded-2xl border border-white/10 bg-[#081121] px-5 py-4 text-lg text-white outline-none transition-all focus:border-cyan-400/40"
            >
              {OSI_LAYERS.map((l, i) => (
                <option
                  key={l.number}
                  value={i}
                  className="bg-[#081121]"
                >
                  L{l.number} — {l.name}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Layer B */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border border-violet-400/10 bg-violet-400/[0.05] p-5 backdrop-blur-xl"
          >
            <label className="mb-3 block text-sm font-semibold uppercase tracking-wider text-violet-300">
              Layer B
            </label>

            <select
              value={right}
              onChange={(e) => setRight(Number(e.target.value))}
              className="w-full rounded-2xl border border-white/10 bg-[#081121] px-5 py-4 text-lg text-white outline-none transition-all focus:border-violet-400/40"
            >
              {OSI_LAYERS.map((l, i) => (
                <option
                  key={l.number}
                  value={i}
                  className="bg-[#081121]"
                >
                  L{l.number} — {l.name}
                </option>
              ))}
            </select>
          </motion.div>
        </div>

        {/* Compare Grid */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{
              y: -4,
              boxShadow: "0 0 35px rgba(34,211,238,0.12)",
            }}
            className="group overflow-hidden rounded-[28px] border border-cyan-400/10 bg-[#081121]/80 backdrop-blur-2xl"
          >

            {/* Header */}
            <div className="border-b border-white/10 bg-cyan-400/[0.04] px-6 py-5">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                    Layer A
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    L{layerLeft.number} — {layerLeft.name}
                  </h3>
                </div>

                <div className="h-12 w-12 rounded-2xl bg-cyan-400/10 blur-xl" />
              </div>
            </div>

            {/* Content */}
            <div className="max-h-[75vh] overflow-auto p-5">
              <LayerByIndex index={left} />
            </div>
          </motion.div>

          {/* RIGHT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{
              y: -4,
              boxShadow: "0 0 35px rgba(168,85,247,0.15)",
            }}
            className="group overflow-hidden rounded-[28px] border border-violet-400/10 bg-[#081121]/80 backdrop-blur-2xl"
          >

            {/* Header */}
            <div className="border-b border-white/10 bg-violet-400/[0.04] px-6 py-5">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-violet-300">
                    Layer B
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    L{layerRight.number} — {layerRight.name}
                  </h3>
                </div>

                <div className="h-12 w-12 rounded-2xl bg-violet-400/10 blur-xl" />
              </div>
            </div>

            {/* Content */}
            <div className="max-h-[75vh] overflow-auto p-5">
              <LayerByIndex index={right} />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}