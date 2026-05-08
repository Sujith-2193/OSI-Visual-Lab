import { motion } from "framer-motion";
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";

import { computePipelineMetrics } from "../../lib/pipelineMetrics";

import { getLayerDesign } from "../../lib/layerDesign";

import { useSimulatorStore } from "../../store/simulatorStore";

import { ChartTooltipContent } from "../ds/ChartTooltipContent";

import { LayerCard } from "../ds/LayerCard";
import { PillButton } from "../ds/PillButton";
import { PillSwitch } from "../ds/PillSwitch";
import { SectionTitle } from "../ds/SectionTitle";
import { SelectField } from "../ds/SelectField";
import { SliderField } from "../ds/SliderField";

import { DelayedTooltip } from "../DelayedTooltip";
import { DownstreamAlerts } from "../DownstreamAlerts";

const L = 2;

const t = getLayerDesign(L);

export function DataLinkLayer() {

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

  const crcPulse =
    useSimulatorStore(
      (s) =>
        s.dataLink
          .crcFailurePulse
    );

  const setBer =
    useSimulatorStore(
      (s) =>
        s.setDataLinkBer
    );

  const setMac =
    useSimulatorStore(
      (s) =>
        s.setDataLinkMac
    );

  const setCsma =
    useSimulatorStore(
      (s) =>
        s.setDataLinkCsma
    );

  const injectBit =
    useSimulatorStore(
      (s) =>
        s.injectBitError
    );

  const reset =
    useSimulatorStore(
      (s) =>
        s.resetDataLinkLayer
    );

  const metrics = useMemo(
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

  const [
    ferSeries,
    setFerSeries,
  ] = useState<
    {
      t: number;
      fer: number;
    }[]
  >([]);

  const [
    crcFails,
    setCrcFails,
  ] = useState(0);

  useEffect(() => {

    const id =
      window.setInterval(() => {

        setFerSeries((s) =>
          [
            ...s,

            {
              t: Date.now(),

              fer: Math.min(
                100,

                dataLink.berPercent *
                  8 +
                  Math.random() *
                    (metrics.framesCorrupted %
                      7)
              ),
            },
          ].slice(-50)
        );
      }, 1100);

    return () =>
      window.clearInterval(id);

  }, [
    dataLink.berPercent,
    metrics.framesCorrupted,
  ]);

  useEffect(() => {

    if (crcPulse > 0) {

      setCrcFails(
        (c) => c + 1
      );
    }

  }, [crcPulse]);

  const crcOk =
    crcFails % 2 === 0;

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

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-amber-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-pink-500/10 blur-[120px]" />
      </div>

      {/* HERO */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow:
            "0 0 40px rgba(245,158,11,0.12)",
        }}
      >

        <LayerCard
          layer={L}
          className="glow-border"
        >

          <div className="space-y-5">

            <div className="inline-flex items-center gap-3 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-pulse" />

              <span className="text-xs uppercase tracking-[0.2em] text-amber-300">
                Frames & MAC Addressing
              </span>
            </div>

            <div>

              <h2 className="text-5xl font-black tracking-tight text-white">
                Data Link Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Simulates Ethernet and
                Wi-Fi frame transmission,
                MAC addressing, CRC
                validation, collisions,
                retries and frame-level
                integrity control.
              </p>
            </div>

            {/* FRAME FLOW */}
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
                "Preamble",
                "Dest MAC",
                "Source MAC",
                "Payload",
                "CRC",
              ].map(
                (
                  step,
                  i
                ) => (
                  <div
                    key={step}
                    className="flex items-center gap-3"
                  >

                    <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 font-mono text-amber-300">
                      {step}
                    </div>

                    {i <
                    4 ? (
                      <div className="text-amber-400">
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

      {/* LIVE FRAME */}
      <LayerCard
        layer={L}
        className="glow-border"
      >

        <SectionTitle className="mb-5">
          Live Ethernet Frame
        </SectionTitle>

        <div className="flex flex-wrap gap-3">

          {[
            "Preamble",
            "Destination",
            "Source",
            "Type",
            "Payload",
            "CRC",
          ].map(
            (
              f,
              i
            ) => (
              <motion.div
                key={f}

                animate={{
                  y: [0, -3, 0],
                }}

                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay:
                    i * 0.15,
                }}

                className="rounded-2xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 font-semibold text-amber-300 shadow-lg"
              >
                {f}
              </motion.div>
            )
          )}
        </div>
      </LayerCard>

      {/* MAIN GRID */}
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">

        {/* LEFT */}
        <LayerCard layer={L}>

          <SectionTitle className="mb-6">
            Data Link Controls
          </SectionTitle>

          <div className="flex flex-col gap-6">

            {/* BER */}
            <SliderField
              layer={L}
              label="Bit Error Rate"
              tooltip="Physical bit corruption rate."
              valueDisplay={`${dataLink.berPercent}%`}
              min={0}
              max={10}
              step={0.1}
              value={
                dataLink.berPercent
              }
              onChange={(e) =>
                setBer(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* MAC */}
            <SelectField
              layer={L}
              label="MAC Protocol"
              tooltip="Frame access method."
              value={
                dataLink.macProtocol
              }
              onChange={(e) =>
                setMac(
                  e.target
                    .value as typeof dataLink.macProtocol
                )
              }
            >

              <option value="ethernet">
                Ethernet
              </option>

              <option value="wifi">
                Wi-Fi
              </option>

              <option value="tokenring">
                Token Ring
              </option>
            </SelectField>

            {/* CSMA */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-5">

              <DelayedTooltip
                content="Carrier sensing collision detection."
                delayMs={500}
              >

                <span className="text-lg font-semibold text-white">
                  CSMA/CD Detection
                </span>
              </DelayedTooltip>

              <PillSwitch
                checked={
                  dataLink.csmaCd
                }
                onChange={() =>
                  setCsma(
                    !dataLink.csmaCd
                  )
                }
                accent={
                  t.accent
                }
                aria-label="CSMA"
              />
            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">

              <PillButton
                variant="primary"
                accent="#ec4899"
                accentHover="#db2777"
                onClick={() =>
                  injectBit()
                }
              >
                Inject Bit Error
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
                Reset
              </PillButton>
            </div>
          </div>
        </LayerCard>

        {/* PROCESS */}
        <LayerCard
          layer={L}
          className="glow-border"
        >

          <SectionTitle className="mb-5">
            Frame Inspector
          </SectionTitle>

          <div className="space-y-4 font-mono text-sm text-gray-300">

            <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-5">

              <p>

                <span className="font-bold text-cyan-300">
                  Destination:
                </span>{" "}

                AA:BB:CC:DD:EE:FF
              </p>

              <p className="mt-3">

                <span className="font-bold text-cyan-300">
                  Source:
                </span>{" "}

                00:11:22:33:44:55
              </p>
            </div>

            <div className="rounded-2xl border border-pink-400/10 bg-pink-400/[0.04] p-5">

              <p>

                <span className="font-bold text-pink-300">
                  CRC:
                </span>{" "}

                0x3F2A
              </p>

              <motion.div
                key={crcFails}

                animate={{
                  opacity: [0.6, 1],
                }}

                className={`mt-3 font-semibold ${
                  crcOk
                    ? "text-green-300"
                    : "text-red-300"
                }`}
              >

                {crcOk
                  ? "✅ Frame Valid"
                  : "❌ CRC Failure"}
              </motion.div>
            </div>

            <div className="rounded-2xl border border-amber-400/10 bg-amber-400/[0.04] p-5">

              <p>

                <span className="font-bold text-amber-300">
                  Collision Status:
                </span>{" "}

                {dataLink.csmaCd
                  ? "Monitoring"
                  : "Disabled"}
              </p>
            </div>
          </div>
        </LayerCard>
      </div>

      {/* CHARTS */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* FER */}
        <motion.div
          whileHover={{
            y: -4,
            boxShadow:
              "0 0 35px rgba(245,158,11,0.12)",
          }}
        >

          <LayerCard
            layer={L}
            className="glow-border"
          >

            <DelayedTooltip
              content="Live frame error graph."
              delayMs={500}
            >

              <SectionTitle className="mb-5 cursor-default">
                Frame Error Rate
              </SectionTitle>
            </DelayedTooltip>

            <div className="min-h-[240px] w-full">

              <ResponsiveContainer
                width="100%"
                height={240}
              >

                <LineChart
                  data={ferSeries}
                >

                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="#1e293b"
                  />

                  <XAxis
                    dataKey="t"
                    hide
                  />

                  <YAxis
                    domain={[
                      0,
                      100,
                    ]}
                    tick={{
                      fill:
                        "#94a3b8",
                      fontSize: 12,
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="fer"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={false}
                    animationDuration={300}
                  />

                  <RTooltip
                    content={
                      <ChartTooltipContent />
                    }
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </LayerCard>
        </motion.div>

        {/* CRC FAILS */}
        <motion.div
          whileHover={{
            y: -4,
            boxShadow:
              "0 0 35px rgba(236,72,153,0.12)",
          }}
        >

          <LayerCard
            layer={L}
            className="glow-border"
          >

            <DelayedTooltip
              content="Counts CRC validation failures."
              delayMs={500}
            >

              <SectionTitle className="mb-5 cursor-default">
                CRC Failure Count
              </SectionTitle>
            </DelayedTooltip>

            <div className="flex flex-col items-center justify-center gap-4 py-12">

              <motion.span
                animate={{
                  scale:
                    crcFails > 4
                      ? [1, 1.08, 1]
                      : 1,
                }}

                transition={{
                  duration: 1,
                  repeat:
                    crcFails > 4
                      ? Infinity
                      : 0,
                }}

                className={`text-6xl font-black ${
                  crcFails > 4
                    ? "text-pink-400"
                    : "text-amber-300"
                }`}
              >

                {crcFails}
              </motion.span>

              <span className="text-sm uppercase tracking-[0.2em] text-gray-400">
                Failures This Session
              </span>
            </div>
          </LayerCard>
        </motion.div>
      </div>
    </motion.div>
  );
}