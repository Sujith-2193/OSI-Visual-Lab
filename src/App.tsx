import { motion } from "framer-motion";

import { RotateCcw } from "lucide-react";

import { CumulativeEffectSidebar } from "./components/CumulativeEffectSidebar";
import { LayerByIndex } from "./components/LayerByIndex";
import { LayerNavFooter } from "./components/ds/LayerNavFooter";
import { Navigation } from "./components/Navigation";
import { PacketCapturePanel } from "./components/PacketCapturePanel";

import { OSI_LAYERS } from "./data/layers";

import { useSimulatorStore } from "./store/simulatorStore";

export default function App() {

  const currentLayerIndex =
    useSimulatorStore(
      (s) => s.currentLayerIndex
    );

  const resetAll =
    useSimulatorStore(
      (s) => s.resetAll
    );

  const layer =
    OSI_LAYERS[currentLayerIndex];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b1020] text-white">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      {/* GRID OVERLAY */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:42px_42px]" />

      <div className="relative z-10 flex min-h-screen flex-col">

        {/* HEADER */}
        <Navigation />

        {/* MAIN LAYOUT */}
        <div className="mx-auto grid w-full max-w-[1800px] flex-1 gap-6 px-6 py-6 lg:grid-cols-[340px_1fr]">

          {/* SIDEBAR */}
          <motion.aside
            initial={{
              opacity: 0,
              x: -20,
            }}

            animate={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.4,
            }}

            className="order-1"
          >

            <div className="sticky top-6 overflow-hidden rounded-[28px] border border-white/10 bg-[#111827]/92 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md">

              {/* SIDEBAR HEADER */}
              <div className="mb-5 flex items-center justify-between">

                <div>

                  <h2 className="text-2xl font-black text-white">
                    Network Telemetry
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    Live propagation analytics
                  </p>
                </div>

                <div className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.9)] animate-pulse" />
              </div>

              <CumulativeEffectSidebar />
            </div>
          </motion.aside>

          {/* MAIN CONTENT */}
          <motion.main
            initial={{
              opacity: 0,
              y: 20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.45,
            }}

            className="order-2 flex min-w-0 flex-col gap-6"
          >

            {/* TOP NAVIGATION */}
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#111827]/92 p-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md">

              <LayerNavFooter />
            </div>

            {/* HERO */}
            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#111827]/92 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md">

              <div className="flex items-center justify-between gap-6">

                <div>

                  <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-300">
                    Interactive OSI Simulation Engine
                  </p>

                  <h1 className="text-4xl font-black tracking-tight text-white">
                    {layer.name}
                  </h1>

                  <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">
                    {layer.shortDescription}
                  </p>
                </div>

                {/* VISUAL GLOW */}
                <div className="hidden h-28 w-28 rounded-full bg-gradient-to-r from-cyan-400/40 to-violet-500/40 blur-2xl lg:block" />
              </div>
            </div>

            {/* CONTENT PANEL */}
            <motion.div
              layout

              className="
                overflow-hidden
                rounded-[28px]
                border
                border-white/10
                bg-[#111827]/92
                p-6
                shadow-[0_8px_30px_rgba(0,0,0,0.18)]
                backdrop-blur-md
              "
            >

              <LayerByIndex
                index={
                  currentLayerIndex
                }
              />
            </motion.div>
          </motion.main>
        </div>

        {/* SIMULATION CONTROLS */}
        <div className="px-6 pb-6">

          <div className="flex flex-wrap items-center justify-end gap-4 overflow-hidden rounded-[24px] border border-white/10 bg-[#111827]/92 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md">

            {/* RESET */}
            <button
              onClick={() =>
                resetAll()
              }

              className="
                inline-flex
                items-center
                gap-3
                rounded-2xl
                border
                border-red-400/20
                bg-red-400/[0.05]
                px-5
                py-3
                text-sm
                font-semibold
                text-red-300
                transition-all
                duration-300

                hover:bg-red-400/[0.08]
              "
            >
              <RotateCcw size={18} />

              Reset Simulation
            </button>
          </div>
        </div>

        {/* PACKET CAPTURE */}
        <PacketCapturePanel />
      </div>
    </div>
  );
}