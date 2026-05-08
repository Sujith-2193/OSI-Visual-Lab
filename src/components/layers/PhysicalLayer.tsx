import { motion } from "framer-motion";

import {
  useMemo,
} from "react";

import { computePipelineMetrics } from "../../lib/pipelineMetrics";

import { getLayerDesign } from "../../lib/layerDesign";

import { useSimulatorStore } from "../../store/simulatorStore";

import { LayerCard } from "../ds/LayerCard";
import { PillButton } from "../ds/PillButton";
import { SectionTitle } from "../ds/SectionTitle";
import { SelectField } from "../ds/SelectField";
import { SliderField } from "../ds/SliderField";

import { DownstreamAlerts } from "../DownstreamAlerts";

const L = 1;

const t =
  getLayerDesign(L);

export function PhysicalLayer() {

  const application =
    useSimulatorStore(
      (s) => s.application
    );

  const presentation =
    useSimulatorStore(
      (s) => s.presentation
    );

  const session =
    useSimulatorStore(
      (s) => s.session
    );

  const transport =
    useSimulatorStore(
      (s) => s.transport
    );

  const network =
    useSimulatorStore(
      (s) => s.network
    );

  const dataLink =
    useSimulatorStore(
      (s) => s.dataLink
    );

  const physical =
    useSimulatorStore(
      (s) => s.physical
    );

  const setMedium =
    useSimulatorStore(
      (s) =>
        s.setPhysicalMedium
    );

  const setSig =
    useSimulatorStore(
      (s) =>
        s.setPhysicalSignal
    );

  const setSnr =
    useSimulatorStore(
      (s) =>
        s.setPhysicalSnr
    );

  const setIf =
    useSimulatorStore(
      (s) =>
        s.setPhysicalInterference
    );

  const setDist =
    useSimulatorStore(
      (s) =>
        s.setPhysicalDistance
    );

  const addRep =
    useSimulatorStore(
      (s) =>
        s.addRepeater
    );

  const reset =
    useSimulatorStore(
      (s) =>
        s.resetPhysicalLayer
    );

  const metrics =
    useMemo(
      () =>
        computePipelineMetrics({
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

  const attenuation =
    useMemo(() => {

      const lossPer100 =
        physical.medium ===
        "fiber"

          ? 0.2

          : physical.medium ===
            "wifi6"

          ? 3

          : 1.2;

      return (
        (physical.distanceM /
          100) *
          lossPer100 +

        (physical.repeaterCount >
        0

          ? -physical.repeaterCount *
            2

          : 0)
      );

    }, [
      physical.medium,
      physical.distanceM,
      physical.repeaterCount,
    ]);

  const flipIndex = 4;

  return (
    <motion.div
      className="relative flex flex-col gap-6 overflow-hidden"

      initial={{
        opacity: 0,
        y: 8,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.3,
      }}
    >

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      {/* HERO */}
      <motion.div
        whileHover={{
          y: -4,

          boxShadow:
            "0 0 40px rgba(34,211,238,0.12)",
        }}
      >

        <LayerCard
          layer={L}
          className="glow-border"
        >

          <div className="space-y-5">

            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)] animate-pulse" />

              <span className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                Physical Signal Propagation
              </span>
            </div>

            <div>

              <h2 className="text-5xl font-black tracking-tight text-white">
                Physical Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Simulates low-level
                electrical and wireless
                transmission behavior
                including attenuation,
                interference, repeater
                amplification and binary
                signal movement across
                communication media.
              </p>
            </div>

            {/* FLOW */}
            <motion.div
              animate={{
                y: [0, -4, 0],
              }}

              transition={{
                duration: 5,
                repeat: Infinity,
              }}

              className="mt-5 flex flex-wrap items-center gap-3"
            >

              {[
                "Binary Stream",
                "Voltage Encoding",
                "Transmission Medium",
                "Noise Injection",
                "Receiver Output",
              ].map(
                (
                  step,
                  i
                ) => (
                  <div
                    key={step}
                    className="flex items-center gap-3"
                  >

                    <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 font-mono text-cyan-300">
                      {step}
                    </div>

                    {i <
                    4 ? (
                      <div className="text-cyan-400">
                        →
                      </div>
                    ) : null}
                  </div>
                )
              )}
            </motion.div>
          </div>
        </LayerCard>
      </motion.div>

      <DownstreamAlerts />

      {/* MAIN GRID */}
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">

        {/* LEFT PANEL */}
        <LayerCard layer={L}>

          <SectionTitle className="mb-6">
            Signal Environment Controls
          </SectionTitle>

          <div className="flex flex-col gap-6">

            {/* MEDIUM */}
            <SelectField
              layer={L}
              label="Transmission Channel"
              tooltip="Different media affect attenuation and signal quality."
              value={
                physical.medium
              }
              onChange={(e) =>
                setMedium(
                  e.target
                    .value as typeof physical.medium
                )
              }
            >

              <option value="copper">
                Copper Ethernet
              </option>

              <option value="fiber">
                Fiber Optic
              </option>

              <option value="wifi6">
                Wi-Fi 6
              </option>
            </SelectField>

            {/* SIGNAL */}
            <SliderField
              layer={L}
              label="Signal Power"
              tooltip="Controls output signal strength."
              valueDisplay={`${physical.signalDbm} dBm`}
              min={-30}
              max={10}
              value={
                physical.signalDbm
              }
              onChange={(e) =>
                setSig(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* SNR */}
            <SliderField
              layer={L}
              label="Noise Ratio"
              tooltip="Indicates transmission clarity."
              valueDisplay={`${physical.snrDb} dB`}
              min={0}
              max={30}
              value={
                physical.snrDb
              }
              onChange={(e) =>
                setSnr(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* INTERFERENCE */}
            <SelectField
              layer={L}
              label="Environmental Interference"
              tooltip="External disturbances affecting transmission."
              value={
                physical.interference
              }
              onChange={(e) =>
                setIf(
                  e.target
                    .value as typeof physical.interference
                )
              }
            >

              <option value="none">
                Stable
              </option>

              <option value="mild">
                Moderate
              </option>

              <option value="severe">
                Severe
              </option>
            </SelectField>

            {/* DISTANCE */}
            <SliderField
              layer={L}
              label="Cable Distance"
              tooltip="Longer distances increase attenuation."
              valueDisplay={`${physical.distanceM} m`}
              min={1}
              max={500}
              value={
                physical.distanceM
              }
              onChange={(e) =>
                setDist(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">

              <PillButton
                variant="primary"
                accent={
                  t.accent
                }
                accentHover={
                  t.accentHover
                }
                onClick={() =>
                  addRep()
                }
              >
                Add Repeater Node (
                {
                  physical.repeaterCount
                }
                )
              </PillButton>

              <PillButton
                variant="secondary"
                accent={
                  t.accent
                }
                accentHover={
                  t.accentHover
                }
                onClick={() =>
                  reset()
                }
              >
                Reset Channel
              </PillButton>
            </div>
          </div>
        </LayerCard>

        {/* RIGHT PANEL */}
        <LayerCard
          layer={L}
          className="glow-border"
        >

          <SectionTitle className="mb-5">
            Binary Transmission Monitor
          </SectionTitle>

          {/* BITS */}
          <div className="flex flex-wrap gap-2 text-xl font-mono font-bold">

            {[1,0,1,1,0,0,1,0].map(
              (
                b,
                i
              ) => (
                <motion.span
                  key={i}

                  animate={{
                    color:
                      i ===
                        flipIndex &&
                      metrics.bitErrors >
                        20

                        ? "#ef4444"

                        : "#ffffff",

                    scale:
                      i ===
                        flipIndex &&
                      metrics.bitErrors >
                        20

                        ? [1,1.2,1]

                        : 1,
                  }}

                  transition={{
                    duration: 0.6,

                    repeat:
                      i ===
                        flipIndex &&
                      metrics.bitErrors >
                        20

                        ? Infinity

                        : 0,
                  }}
                >

                  {i ===
                    flipIndex &&
                  metrics.bitErrors >
                    20

                    ? b === 1
                      ? 0
                      : 1

                    : b}
                </motion.span>
              )
            )}
          </div>

          {/* METRICS */}
          <div className="mt-6 space-y-4 font-mono text-sm text-gray-300">

            {/* CHANNEL */}
            <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-5">

              <p>

                <span className="font-bold text-cyan-300">
                  Active Medium:
                </span>{" "}

                {physical.medium}
              </p>

              <p className="mt-3">

                <span className="font-bold text-cyan-300">
                  Path Length:
                </span>{" "}

                {
                  physical.distanceM
                }
                m
              </p>
            </div>

            {/* ERROR */}
            <div className="rounded-2xl border border-blue-400/10 bg-blue-400/[0.04] p-5">

              <p>

                <span className="font-bold text-blue-300">
                  Bit Error Count:
                </span>{" "}

                {
                  metrics.bitErrors
                }
              </p>

              <p className="mt-3">

                <span className="font-bold text-blue-300">
                  Repeater Nodes:
                </span>{" "}

                {
                  physical.repeaterCount
                }
              </p>
            </div>

            {/* SIGNAL */}
            <div className="rounded-2xl border border-violet-400/10 bg-violet-400/[0.04] p-5">

              <p>

                <span className="font-bold text-violet-300">
                  Propagation Attenuation:
                </span>{" "}

                {attenuation.toFixed(2)} dB
              </p>

              <p className="mt-3">

                <span className="font-bold text-violet-300">
                  Noise Integrity:
                </span>{" "}

                {physical.snrDb} dB
              </p>
            </div>
          </div>
        </LayerCard>
      </div>
    </motion.div>
  );
}