import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  buildPacketCaptureLines,
  computePipelineMetrics,
} from "../lib/pipelineMetrics";
import { useSimulatorStore } from "../store/simulatorStore";

export function PacketCapturePanel() {
  const open = useSimulatorStore((s) => s.packetCaptureOpen);
  const setOpen = useSimulatorStore((s) => s.setPacketCaptureOpen);

  const application = useSimulatorStore((s) => s.application);
  const presentation = useSimulatorStore((s) => s.presentation);
  const session = useSimulatorStore((s) => s.session);
  const transport = useSimulatorStore((s) => s.transport);
  const network = useSimulatorStore((s) => s.network);
  const dataLink = useSimulatorStore((s) => s.dataLink);
  const physical = useSimulatorStore((s) => s.physical);

  const full = useMemo(
    () => ({
      application,
      presentation,
      session,
      transport,
      network,
      dataLink,
      physical,
    }),
    [
      application,
      presentation,
      session,
      transport,
      network,
      dataLink,
      physical,
    ]
  );

  const metrics = useMemo(() => computePipelineMetrics(full), [full]);

  const lines = useMemo(
    () => buildPacketCaptureLines(full, metrics),
    [full, metrics]
  );

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-cyan-400/20 bg-[#071120]/90 backdrop-blur-2xl shadow-[0_-10px_40px_rgba(0,255,255,0.08)]"
    >
      {/* Header */}
      <div className="mx-auto flex max-w-[1700px] items-center justify-between border-b border-white/10 px-6 py-4">

        <div className="flex items-center gap-3">

          {/* Live Dot */}
          <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.9)] animate-pulse" />

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
              Simulated Wireshark
            </h2>

            <p className="text-xs text-gray-400">
              Live Packet Inspection Console
            </p>
          </div>
        </div>

        {/* Close Button */}
        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 25px rgba(34,211,238,0.35)",
          }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm font-semibold text-cyan-200 transition-all duration-300 hover:bg-cyan-400/20"
        >
          Close
        </motion.button>
      </div>

      {/* Packet Console */}
      <div className="mx-auto max-h-[38vh] max-w-[1700px] overflow-auto px-6 py-4 font-mono text-[13px] leading-relaxed">

        <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-3 text-xs uppercase tracking-wider text-gray-400">
          <span>Time</span>
          <span>Source</span>
          <span>Destination</span>
          <span>Protocol</span>
          <span>Length</span>
          <span>Info</span>
        </div>

        <div className="space-y-2">
          {lines.map((ln, i) => (
            <motion.div
              key={`${i}-${ln.slice(0, 12)}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.015 }}
              whileHover={{
                scale: 1.01,
                backgroundColor: "rgba(34,211,238,0.06)",
              }}
              className="group rounded-xl border border-transparent bg-white/[0.02] px-4 py-3 text-gray-300 transition-all duration-300 hover:border-cyan-400/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.08)]"
            >
              <div className="flex items-start gap-3">

                {/* Glow Indicator */}
                <div className="mt-1.5 h-2 w-2 rounded-full bg-cyan-400 opacity-70 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

                {/* Packet Text */}
                <div className="break-all text-[13px] leading-relaxed text-gray-200">
                  {ln}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}