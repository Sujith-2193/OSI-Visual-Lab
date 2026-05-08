import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { SectionTitle } from "../ds/SectionTitle";
import { SelectField } from "../ds/SelectField";
import { SliderField } from "../ds/SliderField";

import { DelayedTooltip } from "../DelayedTooltip";
import { DownstreamAlerts } from "../DownstreamAlerts";

const L = 3;
const t = getLayerDesign(L);

export function NetworkLayer() {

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

  const setHops =
    useSimulatorStore(
      (s) =>
        s.setNetworkHopCount
    );

  const setRoute =
    useSimulatorStore(
      (s) =>
        s.setNetworkRouting
    );

  const setMtu =
    useSimulatorStore(
      (s) =>
        s.setNetworkMtu
    );

  const setTtl =
    useSimulatorStore(
      (s) =>
        s.setNetworkTtl
    );

  const reset =
    useSimulatorStore(
      (s) =>
        s.resetNetworkLayer
    );

  const [
    traceOpen,
    setTraceOpen,
  ] = useState(false);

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

  const hopBars =
    useMemo(() => {

      const base =
        network.routingProtocol ===
        "ospf"
          ? 10
          : network.routingProtocol ===
            "bgp"
          ? 15
          : 12;

      return Array.from(
        {
          length:
            network.hopCount,
        },
        (_, i) => ({
          hop: `R${i + 1}`,
          ms: Math.round(
            base +
              i * 2 +
              (network.mtu <
              1200
                ? 4
                : 0)
          ),
        })
      );
    }, [
      network.hopCount,
      network.routingProtocol,
      network.mtu,
    ]);

  const ttlSteps =
    useMemo(() => {

      const hops =
        Math.min(
          network.hopCount,
          8
        );

      return Array.from(
        {
          length:
            hops + 1,
        },
        (_, i) =>
          network.ttlStart -
          i
      );
    }, [
      network.hopCount,
      network.ttlStart,
    ]);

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

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* HERO */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow:
            "0 0 45px rgba(168,85,247,0.12)",
        }}
      >

        <LayerCard
          layer={L}
          className="glow-border"
        >

          <div className="space-y-5">

            <div className="inline-flex items-center gap-3 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(168,85,247,0.9)] animate-pulse" />

              <span className="text-xs uppercase tracking-[0.2em] text-violet-300">
                Adaptive Routing Engine
              </span>
            </div>

            <div>

              <h2 className="text-5xl font-black tracking-tight text-white">
                Network Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Real-time IP routing
                simulation including hop
                traversal, fragmentation,
                MTU behavior, TTL decay
                and routing protocol
                decisions across dynamic
                network paths.
              </p>
            </div>

            {/* FLOW */}
            <motion.div
              animate={{
                y: [0, -6, 0],
              }}

              transition={{
                duration: 5,
                repeat: Infinity,
              }}

              className="mt-4 flex flex-wrap items-center gap-3"
            >

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 font-mono text-cyan-300">
                Client
              </div>

              {Array.from({
                length: Math.min(
                  network.hopCount,
                  5
                ),
              }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3"
                >

                  <div className="h-[2px] w-10 bg-gradient-to-r from-cyan-400 to-violet-400" />

                  <motion.div
                    whileHover={{
                      scale: 1.08,
                      y: -4,
                    }}

                    className="rounded-2xl border border-violet-400/20 bg-violet-400/10 px-4 py-3 font-mono text-violet-300"
                  >
                    R{i + 1}
                  </motion.div>
                </div>
              ))}

              <div className="h-[2px] w-10 bg-gradient-to-r from-violet-400 to-pink-400" />

              <div className="rounded-2xl border border-pink-400/20 bg-pink-400/10 px-4 py-3 font-mono text-pink-300">
                Server
              </div>
            </motion.div>
          </div>
        </LayerCard>
      </motion.div>

      <DownstreamAlerts />

      {/* TOPOLOGY */}
      <LayerCard
        layer={L}
        className="overflow-hidden"
      >

        <SectionTitle className="mb-6">
          Network Transit Map
        </SectionTitle>

        <div className="overflow-x-auto">

          <div className="flex min-w-[650px] items-center gap-3 py-4">

            <motion.div
              whileHover={{
                scale: 1.06,
              }}

              className="rounded-[20px] border border-cyan-400/20 bg-cyan-400/10 px-5 py-4 font-mono font-bold text-cyan-300 shadow-lg"
            >
              [CLIENT]
            </motion.div>

            {Array.from({
              length: Math.min(
                network.hopCount,
                8
              ),
            }).map((_, i) => (
              <div
                key={i}
                className="flex flex-1 items-center gap-3"
              >

                <div className="h-[2px] flex-1 bg-gradient-to-r from-cyan-400 to-violet-400" />

                <motion.div
                  layout

                  whileHover={{
                    scale: 1.08,
                    y: -4,
                    boxShadow:
                      "0 0 35px rgba(168,85,247,0.18)",
                  }}

                  className="rounded-[20px] border border-violet-400/20 bg-[#081121]/80 px-5 py-4 shadow-xl backdrop-blur-xl"
                >

                  <div className="flex flex-col items-center">

                    <span className="font-mono text-sm font-bold text-violet-300">
                      ROUTER {i + 1}
                    </span>

                    <span className="mt-2 text-xs text-gray-400">
                      {hopBars[i]?.ms ??
                        10}
                      ms
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}

            <div className="h-[2px] flex-1 bg-gradient-to-r from-violet-400 to-pink-400" />

            <motion.div
              whileHover={{
                scale: 1.06,
              }}

              className="rounded-[20px] border border-pink-400/20 bg-pink-400/10 px-5 py-4 font-mono font-bold text-pink-300 shadow-lg"
            >
              [SERVER]
            </motion.div>
          </div>
        </div>
      </LayerCard>

      {/* CONTROLS */}
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">

        {/* LEFT */}
        <LayerCard layer={L}>

          <SectionTitle className="mb-6">
            Network Controls
          </SectionTitle>

          <div className="flex flex-col gap-6">

            <SliderField
              layer={L}
              label="Hop Count"
              tooltip="More hops increase propagation delay."
              valueDisplay={`${network.hopCount}`}
              min={1}
              max={15}
              value={
                network.hopCount
              }
              onChange={(e) =>
                setHops(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            <SelectField
              layer={L}
              label="Routing Protocol"
              tooltip="Routing path behavior."
              value={
                network.routingProtocol
              }
              onChange={(e) =>
                setRoute(
                  e.target
                    .value as typeof network.routingProtocol
                )
              }
            >

              <option value="static">
                Static
              </option>

              <option value="ospf">
                OSPF
              </option>

              <option value="bgp">
                BGP
              </option>
            </SelectField>

            <SliderField
              layer={L}
              label="MTU Size"
              tooltip="Lower MTU increases fragmentation."
              valueDisplay={`${network.mtu} B`}
              min={500}
              max={1500}
              step={10}
              value={network.mtu}
              onChange={(e) =>
                setMtu(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            <SliderField
              layer={L}
              label="TTL Start"
              tooltip="Packet lifetime counter."
              valueDisplay={`${network.ttlStart}`}
              min={16}
              max={255}
              value={
                network.ttlStart
              }
              onChange={(e) =>
                setTtl(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            <div className="flex flex-wrap gap-4">

              <PillButton
                variant="primary"
                accent={t.accent}
                accentHover={
                  t.accentHover
                }
                onClick={() =>
                  setTraceOpen(
                    (v) => !v
                  )
                }
              >
                Route Discovery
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
        <LayerCard layer={L}>

          <SectionTitle className="mb-5">
            Packet Route Metadata
          </SectionTitle>

          <motion.pre
            animate={{
              opacity: [0.9, 1],
            }}

            transition={{
              duration: 2,
              repeat: Infinity,
            }}

            className="overflow-auto rounded-[24px] border border-white/10 bg-[#081121]/80 p-5 font-mono text-[13px] leading-relaxed text-cyan-300"
          >
{`Source IP : 192.168.1.100
Destination: 8.8.8.8

TTL Path:
${ttlSteps.join(" → ")}

Checksum:
0x7A3F

Protocol:
${network.routingProtocol.toUpperCase()}

MTU:
${network.mtu} Bytes`}
          </motion.pre>
        </LayerCard>
      </div>

      {/* CHARTS */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* DELAY */}
        <motion.div
          whileHover={{
            y: -4,
            boxShadow:
              "0 0 35px rgba(34,211,238,0.12)",
          }}
        >

          <LayerCard layer={L}>

            <DelayedTooltip
              content="Illustrative routing delay by hop."
              delayMs={500}
            >

              <SectionTitle className="mb-5 cursor-default">
                Transit Delay Matrix
              </SectionTitle>
            </DelayedTooltip>

            <div className="min-h-[240px] w-full">

              <ResponsiveContainer
                width="100%"
                height={240}
              >

                <BarChart
                  data={hopBars}
                >

                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="#1e293b"
                  />

                  <XAxis
                    dataKey="hop"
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
                    dataKey="ms"
                    fill="#8b5cf6"
                    radius={[
                      8,
                      8,
                      0,
                      0,
                    ]}
                    animationDuration={
                      400
                    }
                  />

                  <RTooltip
                    content={
                      <ChartTooltipContent />
                    }
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </LayerCard>
        </motion.div>

        {/* FRAGMENTATION */}
        <motion.div
          whileHover={{
            y: -4,
            boxShadow:
              "0 0 35px rgba(236,72,153,0.12)",
          }}
        >

          <LayerCard layer={L}>

            <SectionTitle className="mb-5">
              Datagram Fragment Activity
            </SectionTitle>

            <div className="flex flex-col items-center justify-center gap-3 py-12">

              <motion.span
                key={
                  metrics.fragmentationCount
                }

                initial={{
                  scale: 0.92,
                  opacity: 0.7,
                }}

                animate={{
                  scale: 1,
                  opacity: 1,
                }}

                className="text-[72px] font-black tracking-tight text-pink-300"
              >
                {
                  metrics.fragmentationCount
                }
              </motion.span>

              <span className="text-sm uppercase tracking-[0.2em] text-gray-400">
                Active Fragment Units
              </span>
            </div>
          </LayerCard>
        </motion.div>
      </div>

      {/* TRACE */}
      {traceOpen ? (
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}
        >

          <LayerCard
            layer={L}
            className="glow-border"
          >

            <SectionTitle className="mb-5">
              Path Discovery Timeline
            </SectionTitle>

            <ul className="space-y-3 font-mono text-[14px]">

              {hopBars.map(
                (h, i) => (
                  <motion.li
                    key={h.hop}

                    whileHover={{
                      x: 6,
                    }}

                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-gray-300"
                  >

                    <span>
                      {i + 1}.{" "}
                      {h.hop}
                    </span>

                    <span className="text-cyan-300">
                      {h.ms} ms
                    </span>
                  </motion.li>
                )
              )}
            </ul>
          </LayerCard>
        </motion.div>
      ) : null}
    </motion.div>
  );
}