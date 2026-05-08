import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

import {
  compressedSizeBytes,
  computePipelineMetrics,
} from "../../lib/pipelineMetrics";

import { getLayerDesign } from "../../lib/layerDesign";

import { useSimulatorStore } from "../../store/simulatorStore";

import { DelayedTooltip } from "../DelayedTooltip";
import { DownstreamAlerts } from "../DownstreamAlerts";

import { LayerCard } from "../ds/LayerCard";
import { PillButton } from "../ds/PillButton";
import { SectionTitle } from "../ds/SectionTitle";
import { SelectField } from "../ds/SelectField";
import { SliderField } from "../ds/SliderField";

const L = 6;

const t = getLayerDesign(L);

function encPreview(enc: string): string {

  if (enc === "none") {
    return "CUFD…";
  }

  return "3F2A9C…";
}

export function PresentationLayer() {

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

  const setEnc =
    useSimulatorStore(
      (s) =>
        s.setPresentationEncryption
    );

  const setComp =
    useSimulatorStore(
      (s) =>
        s.setPresentationCompression
    );

  const setEncStr =
    useSimulatorStore(
      (s) =>
        s.setPresentationEncoding
    );

  const setHex =
    useSimulatorStore(
      (s) =>
        s.setPresentationShowHexDump
    );

  const reset =
    useSimulatorStore(
      (s) =>
        s.resetPresentationLayer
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

  const barData = useMemo(
    () => [
      {
        name: "Original",
        bytes:
          application.dataSizeBytes,
      },

      {
        name: "Optimized",
        bytes:
          compressedSizeBytes(
            application.dataSizeBytes,
            presentation.compressionRatioPercent
          ),
      },
    ],
    [
      application.dataSizeBytes,
      presentation.compressionRatioPercent,
    ]
  );

  const gaugeData = useMemo(
    () => [
      {
        name: "cpu",
        value:
          metrics.encryptionCpuPercent,
        fill: "#06b6d4",
      },
    ],
    [
      metrics.encryptionCpuPercent,
    ]
  );

  const plainText =
    "Network Payload";

  const hexPlain =
    useMemo(() => {

      const te =
        new TextEncoder();

      return Array.from(
        te.encode(plainText)
      )
        .map((b) =>
          b
            .toString(16)
            .padStart(2, "0")
        )
        .join(" ");

    }, []);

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

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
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
                Secure Data Transformation
              </span>
            </div>

            <div>

              <h2 className="text-5xl font-black tracking-tight text-white">
                Presentation Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Simulates secure payload
                encryption, compression,
                character encoding and
                binary formatting before
                transmission through the
                networking pipeline.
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

              className="mt-6 flex flex-wrap items-center gap-3"
            >

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 font-mono text-cyan-300">
                Payload
              </div>

              <div className="text-cyan-400">
                →
              </div>

              <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 px-4 py-3 font-mono text-violet-300">
                Encrypt
              </div>

              <div className="text-violet-400">
                →
              </div>

              <div className="rounded-2xl border border-pink-400/20 bg-pink-400/10 px-4 py-3 font-mono text-pink-300">
                Compress
              </div>

              <div className="text-pink-400">
                →
              </div>

              <div className="rounded-2xl border border-green-400/20 bg-green-400/10 px-4 py-3 font-mono text-green-300">
                Encoded Stream
              </div>
            </motion.div>
          </div>
        </LayerCard>
      </motion.div>

      <DownstreamAlerts />

      {/* PREVIEW */}
      <div className="grid gap-6 lg:grid-cols-3">

        {[
          {
            title:
              "Original Payload",

            body:
              plainText,

            color:
              "border-cyan-400/20 bg-cyan-400/[0.05] text-cyan-300",
          },

          {
            title:
              "Encrypted Output",

            body:
              encPreview(
                presentation.encryption
              ),

            color:
              "border-violet-400/20 bg-violet-400/[0.05] text-violet-300",
          },

          {
            title:
              "Compressed Stream",

            body:
              "[Encoded Binary]",

            color:
              "border-pink-400/20 bg-pink-400/[0.05] text-pink-300",
          },
        ].map((p) => (
          <motion.div
            key={p.title}

            whileHover={{
              y: -5,
              scale: 1.01,
            }}
          >

            <LayerCard layer={L}>

              <div
                className={`rounded-2xl border p-5 ${p.color}`}
              >

                <h3 className="mb-4 text-xl font-bold">
                  {p.title}
                </h3>

                <AnimatePresence mode="wait">

                  <motion.pre
                    key={p.body}

                    initial={{
                      opacity: 0,
                      y: 6,
                    }}

                    animate={{
                      opacity: 1,
                      y: 0,
                    }}

                    exit={{
                      opacity: 0,
                      y: -6,
                    }}

                    className="min-h-[5rem] whitespace-pre-wrap break-all font-mono text-lg"
                  >
                    {p.body}
                  </motion.pre>
                </AnimatePresence>
              </div>
            </LayerCard>
          </motion.div>
        ))}
      </div>

      {/* SETTINGS */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* LEFT */}
        <LayerCard layer={L}>

          <SectionTitle className="mb-6">
            Presentation Controls
          </SectionTitle>

          <div className="flex flex-col gap-6">

            <SelectField
              layer={L}
              label="Encryption"
              tooltip="AES encryption simulation."
              value={
                presentation.encryption
              }
              onChange={(e) =>
                setEnc(
                  e.target
                    .value as typeof presentation.encryption
                )
              }
            >

              <option value="none">
                None
              </option>

              <option value="aes128">
                AES-128
              </option>

              <option value="aes256">
                AES-256
              </option>
            </SelectField>

            <SliderField
              layer={L}
              label="Compression Ratio"
              tooltip="Compression percentage."
              valueDisplay={`${presentation.compressionRatioPercent}%`}
              min={0}
              max={90}
              value={
                presentation.compressionRatioPercent
              }
              onChange={(e) =>
                setComp(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            <SelectField
              layer={L}
              label="Character Encoding"
              tooltip="Encoding standard selection."
              value={
                presentation.encoding
              }
              onChange={(e) =>
                setEncStr(
                  e.target
                    .value as typeof presentation.encoding
                )
              }
            >

              <option value="ascii">
                ASCII
              </option>

              <option value="utf8">
                UTF-8
              </option>

              <option value="utf16">
                UTF-16
              </option>
            </SelectField>

            <div className="flex flex-wrap gap-4">

              <PillButton
                variant="primary"
                accent={t.accent}
                accentHover={
                  t.accentHover
                }
                onClick={() =>
                  setHex(
                    !presentation.showHexDump
                  )
                }
              >
                Toggle Byte Stream
              </PillButton>

              <PillButton
                variant="secondary"
                accent={t.accent}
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

        {/* RIGHT */}
        <div className="flex flex-col gap-6">

          {/* COMPRESSION */}
          <motion.div
            whileHover={{
              y: -4,
              boxShadow:
                "0 0 35px rgba(34,211,238,0.12)",
            }}
          >

            <LayerCard layer={L}>

              <DelayedTooltip
                content="Payload reduction after compression."
                delayMs={500}
              >

                <SectionTitle className="mb-5 cursor-default">
                  Payload Reduction Analysis
                </SectionTitle>
              </DelayedTooltip>

              <div className="min-h-[240px] w-full">

                <ResponsiveContainer
                  width="100%"
                  height={240}
                >

                  <BarChart
                    data={barData}
                  >

                    <CartesianGrid
                      strokeDasharray="4 4"
                      stroke="#1e293b"
                    />

                    <XAxis
                      dataKey="name"
                      tick={{
                        fill:
                          "#94a3b8",
                        fontSize: 12,
                      }}
                    />

                    <YAxis
                      tick={{
                        fill:
                          "#94a3b8",
                        fontSize: 12,
                      }}
                    />

                    <Bar
                      dataKey="bytes"
                      fill="#06b6d4"
                      radius={[
                        8,
                        8,
                        0,
                        0,
                      ]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </LayerCard>
          </motion.div>

          {/* CPU */}
          <motion.div
            whileHover={{
              y: -4,
              boxShadow:
                "0 0 35px rgba(168,85,247,0.12)",
            }}
          >

            <LayerCard layer={L}>

              <DelayedTooltip
                content="Encryption processing load."
                delayMs={500}
              >

                <SectionTitle className="mb-5 cursor-default">
                  Cryptographic Processing Load
                </SectionTitle>
              </DelayedTooltip>

              <div className="relative mx-auto h-52 w-52">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="58%"
                    outerRadius="100%"
                    barSize={16}
                    data={gaugeData}
                    startAngle={90}
                    endAngle={-270}
                  >

                    <PolarAngleAxis
                      type="number"
                      domain={[
                        0,
                        100,
                      ]}
                      angleAxisId={0}
                      tick={false}
                    />

                    <RadialBar
                      dataKey="value"
                      cornerRadius={10}
                      background={{
                        fill:
                          "#1e293b",
                      }}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

                  <div className="text-center">

                    <p className="text-5xl font-black text-cyan-300">
                      {
                        metrics.encryptionCpuPercent
                      }
                      %
                    </p>

                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gray-400">
                      CPU Usage
                    </p>
                  </div>
                </div>
              </div>
            </LayerCard>
          </motion.div>
        </div>
      </div>

      {/* HEX */}
      {presentation.showHexDump ? (
        <motion.div
          initial={{
            opacity: 0,
            height: 0,
          }}

          animate={{
            opacity: 1,
            height: "auto",
          }}

          className="overflow-hidden"
        >

          <LayerCard
            layer={L}
            className="glow-border"
          >

            <SectionTitle className="mb-4">
              Encoded Byte Stream
            </SectionTitle>

            <motion.pre
              animate={{
                opacity: [0.9, 1],
              }}

              transition={{
                duration: 2,
                repeat: Infinity,
              }}

              className="overflow-auto rounded-[24px] border border-cyan-400/10 bg-[#081121]/80 p-6 font-mono text-[15px] leading-relaxed text-cyan-300"
            >
              {hexPlain}
            </motion.pre>
          </LayerCard>
        </motion.div>
      ) : null}
    </motion.div>
  );
}