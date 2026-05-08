import logo from "../assets/logo.png";

import { OSI_LAYERS } from "../data/layers";
import { LAYER_GRADIENT } from "../lib/layerDesign";
import { useSimulatorStore } from "../store/simulatorStore";

export function Navigation() {

  const currentLayerIndex =
    useSimulatorStore(
      (s) => s.currentLayerIndex
    );

  const layer =
    OSI_LAYERS[currentLayerIndex];


  return (
    <header className="border-b border-white/10 bg-[#081120]/95 backdrop-blur-md">

      <div className="mx-auto flex max-w-[1800px] items-center justify-between px-8 py-5">

        {/* LEFT LOGO */}
        <div className="hidden w-[260px] items-center justify-start lg:flex">

          <div className="relative flex items-center justify-center">

            {/* GLOW */}
            <div className="absolute h-32 w-32 bg-cyan-400/10 blur-3xl" />

            {/* LOGO */}
            <img
              src={logo}
              alt="OSI Simulator Logo"
              className="
                relative
                h-38
                w-38
                object-contain
                opacity-100
                drop-shadow-[0_0_25px_rgba(34,211,238,0.35)]
                transition-all
                duration-300
                hover:scale-105
              "
            />
          </div>
        </div>

        {/* CENTER */}
        <div className="flex flex-1 flex-col items-start justify-normal text-left">

          {/* TITLE */}
          <h1 className="text-5xl font-black tracking-tight text-white">
            OSI Visual Lab
          </h1>

          {/* ACTIVE LAYER */}
          <p className="mt-2 text-2xl text-gray-300">
            Layer {layer.number} — {layer.name}
          </p>
        </div>

        {/* RIGHT ACTIVE CARD */}
        <div className="hidden w-[260px] justify-end lg:flex">

          <div className="border border-white/10 bg-[#111827]/90 px-6 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.18)] rounded-sm">

            <div className="flex items-center gap-4">

              {/* LAYER NUMBER */}
              <div
                className="flex h-16 w-16 items-center justify-center text-3xl font-black text-[#081120] shadow-inner rounded-sm"
                style={{
                  background:
                    LAYER_GRADIENT,
                }}
              >
                {layer.number}
              </div>

              {/* TEXT */}
              <div>

                <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                  Active
                </p>

                <h2 className="text-xl font-bold text-white">
                  {layer.name}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}