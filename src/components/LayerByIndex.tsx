import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { OSI_LAYERS } from "../data/layers";

import { ApplicationLayer } from "./ApplicationLayer";

import { PresentationLayer } from "./layers/PresentationLayer";
import { SessionLayer } from "./layers/SessionLayer";
import { TransportLayer } from "./layers/TransportLayer";
import { NetworkLayer } from "./layers/NetworkLayer";
import { DataLinkLayer } from "./layers/DataLinkLayer";
import { PhysicalLayer } from "./layers/PhysicalLayer";

export function LayerByIndex({
  index,
}: {
  index: number;
}) {

  const layer =
    OSI_LAYERS[index];

  const renderLayer =
    () => {

      switch (
        layer.number
      ) {

        case 7:
          return (
            <ApplicationLayer />
          );

        case 6:
          return (
            <PresentationLayer />
          );

        case 5:
          return (
            <SessionLayer />
          );

        case 4:
          return (
            <TransportLayer />
          );

        case 3:
          return (
            <NetworkLayer />
          );

        case 2:
          return (
            <DataLinkLayer />
          );

        case 1:
          return (
            <PhysicalLayer />
          );

        default:
          return null;
      }
    };

  return (
    <AnimatePresence mode="wait">

      <motion.div
        key={
          layer.number
        }

        initial={{
          opacity: 0,
          y: 20,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        exit={{
          opacity: 0,
          y: -12,
        }}

        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}

        className="
          relative
          overflow-hidden

          rounded-md
        "
      >

        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div className="absolute left-0 top-0 h-64 w-64 bg-cyan-500/10 blur-[120px]" />

          <div className="absolute bottom-0 right-0 h-64 w-64 bg-violet-500/10 blur-[120px]" />
        </div>

        {/* MAIN CONTAINER */}
        <motion.div
          whileHover={{
            y: -2,
          }}

          transition={{
            duration: 0.2,
          }}

          className="
            relative

            rounded-md

            border
            border-white/10

            bg-[#081121]/88

            p-6

            shadow-[0_8px_28px_rgba(0,0,0,0.18)]

            backdrop-blur-xl
          "
        >

          {/* TOP LINE */}
          <div
            className="
              absolute
              left-0
              top-0

              h-[3px]
              w-full

              bg-gradient-to-r
              from-cyan-400
              via-violet-400
              to-pink-400
            "
          />

          {/* HEADER */}
          <div className="mb-8 flex flex-wrap items-start justify-between gap-6">

            {/* LEFT */}
            <div>

              {/* STATUS */}
              <div
                className="
                  mb-4

                  inline-flex
                  items-center
                  gap-3

                  rounded-md

                  border
                  border-cyan-400/10

                  bg-cyan-400/[0.05]

                  px-4
                  py-2
                "
              >

                <div
                  className="
                    h-2
                    w-2

                    bg-cyan-400

                    shadow-[0_0_12px_rgba(34,211,238,0.8)]

                    animate-pulse
                  "
                />

                <span
                  className="
                    text-[11px]
                    font-semibold

                    uppercase
                    tracking-[0.18em]

                    text-cyan-300
                  "
                >
                  Active Simulation Layer
                </span>
              </div>

              {/* TITLE */}
              <h1
                className="
                  text-4xl
                  font-black
                  tracking-tight

                  text-white
                "
              >
                Layer {
                  layer.number
                }
              </h1>

              <p
                className="
                  mt-2

                  text-xl
                  font-semibold

                  text-cyan-300
                "
              >
                {layer.name}
              </p>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-4

                  max-w-3xl

                  text-[15px]
                  leading-relaxed

                  text-gray-400
                "
              >
                Dynamic protocol simulation for the{" "}
                {layer.name} layer
                including telemetry,
                packet behavior,
                transmission analysis
                and layered network
                interactions.
              </p>
            </div>

            {/* LAYER BADGE */}
            <div
              className="
                hidden

                min-w-[150px]

                border
                border-cyan-400/10

                bg-cyan-400/[0.05]

                px-5
                py-4

                text-right

                shadow-[0_6px_20px_rgba(0,0,0,0.14)]

                lg:block
              "
            >

              <p
                className="
                  text-[11px]

                  uppercase
                  tracking-[0.18em]

                  text-cyan-300
                "
              >
                Layer ID
              </p>

              <p
                className="
                  mt-2

                  text-3xl
                  font-black

                  text-white
                "
              >
                L{
                  layer.number
                }
              </p>
            </div>
          </div>

          {/* LAYER CONTENT */}
          <div className="relative z-10">

            {renderLayer()}

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}