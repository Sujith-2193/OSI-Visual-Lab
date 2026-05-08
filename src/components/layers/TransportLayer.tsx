import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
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
import { SliderField } from "../ds/SliderField";

import { DelayedTooltip } from "../DelayedTooltip";
import { DownstreamAlerts } from "../DownstreamAlerts";

const L = 4;

const t = getLayerDesign(L);

type CellState =
  | "ok"
  | "lost"
  | "wait"
  | "rtx";

const COLORS: Record<
  CellState,
  string
> = {
  ok: "bg-green-400",
  lost: "bg-red-400",
  wait: "bg-yellow-400",
  rtx: "bg-cyan-400",
};

export function TransportLayer() {
  const application = useSimulatorStore(
    (s) => s.application
  );

  const presentation = useSimulatorStore(
    (s) => s.presentation
  );

  const session = useSimulatorStore(
    (s) => s.session
  );

  const transport = useSimulatorStore(
    (s) => s.transport
  );

  const network = useSimulatorStore(
    (s) => s.network
  );

  const dataLink = useSimulatorStore(
    (s) => s.dataLink
  );

  const physical = useSimulatorStore(
    (s) => s.physical
  );

  const setProto = useSimulatorStore(
    (s) => s.setTransportProtocol
  );

  const setLoss = useSimulatorStore(
    (s) => s.setTransportPacketLoss
  );

  const setLat = useSimulatorStore(
    (s) => s.setTransportLatency
  );

  const setWin = useSimulatorStore(
    (s) => s.setTransportWindow
  );

  const setOo = useSimulatorStore(
    (s) => s.setTransportOutOfOrderUdp
  );

  const congest = useSimulatorStore(
    (s) => s.simulateCongestion
  );

  const reset = useSimulatorStore(
    (s) => s.resetTransportLayer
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

  const [grid, setGrid] =
    useState<CellState[]>(() =>
      Array.from(
        { length: 64 },
        () => "ok"
      )
    );

  const [
    throughputSeries,
    setThroughputSeries,
  ] = useState<
    {
      t: number;
      v: number;
    }[]
  >([]);

  const [rtxSeries, setRtxSeries] =
    useState<
      {
        t: number;
        r: number;
      }[]
    >([]);

  const loss =
    transport.packetLossPercent /
    100;

  const deliveredPct =
    Math.round(
      metrics.deliveryRatio * 1000
    ) / 10;

  useEffect(() => {
    const id =
      window.setInterval(() => {

        setGrid(() => {
          const next: CellState[] = [];

          for (
            let i = 0;
            i < 64;
            i++
          ) {

            const r = Math.random();

            if (
              transport.protocol ===
              "tcp"
            ) {

              if (
                r <
                loss * 0.9
              ) {
                next.push("lost");
              } else if (
                r <
                loss * 0.9 +
                  0.06
              ) {
                next.push("wait");
              } else if (
                r <
                loss + 0.08
              ) {
                next.push("rtx");
              } else {
                next.push("ok");
              }

            } else {

              if (r < loss) {
                next.push("lost");
              } else if (
                transport.outOfOrderUdp &&
                r <
                  loss +
                    0.12
              ) {
                next.push("wait");
              } else {
                next.push("ok");
              }
            }
          }

          return next;
        });

        const v = Math.max(
          0.1,
          metrics.throughputMbps *
            (0.85 +
              Math.random() *
                0.3)
        );

        const rtx =
          transport.protocol ===
          "tcp"
            ? Math.min(
                100,
                loss * 80 +
                  Math.random() *
                    12
              )
            : 0;

        setThroughputSeries((s) =>
          [
            ...s,
            {
              t: Date.now(),
              v,
            },
          ].slice(-45)
        );

        setRtxSeries((s) =>
          [
            ...s,
            {
              t: Date.now(),
              r: rtx,
            },
          ].slice(-45)
        );
      }, 900);

    return () =>
      window.clearInterval(id);
  }, [
    loss,
    metrics.throughputMbps,
    transport.protocol,
    transport.outOfOrderUdp,
  ]);

  const pieData = [
    {
      name: "Delivered",
      value: deliveredPct,
    },

    {
      name: "Dropped",
      value: Math.max(
        0,
        100 - deliveredPct
      ),
    },
  ];

  const pieColors = [
    "#22c55e",
    "#ef4444",
  ];

  const [
    seqTick,
    setSeqTick,
  ] = useState(0);

  useEffect(() => {
    const id =
      window.setInterval(
        () =>
          setSeqTick(
            (x) =>
              (x + 1) % 24
          ),
        700
      );

    return () =>
      window.clearInterval(id);
  }, []);

  const checksumOk =
    transport.packetLossPercent <
      12 ||
    transport.protocol === "tcp";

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

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* HERO */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow:
            "0 0 40px rgba(249,115,22,0.12)",
        }}
      >

        <LayerCard
          layer={L}
          className="glow-border"
        >

          <div className="space-y-5">

            <div className="inline-flex items-center gap-3 rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.9)] animate-pulse" />

              <span className="text-xs uppercase tracking-[0.2em] text-orange-300">
                TCP / UDP Simulation
              </span>
            </div>

            <div>
              <h2 className="text-5xl font-black tracking-tight text-white">
                Transport Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Real-time simulation of
                TCP reliability, UDP
                delivery, retransmissions,
                congestion, latency and
                throughput behavior.
              </p>
            </div>
          </div>
        </LayerCard>
      </motion.div>

      <DownstreamAlerts />

      {/* SEGMENT GRID */}
      <LayerCard
        layer={L}
        className="glow-border"
      >

        <DelayedTooltip
          content="Live transport segment visualization."
          delayMs={500}
        >

          <SectionTitle className="mb-5 cursor-default">
            Live Segment Grid
          </SectionTitle>
        </DelayedTooltip>

        <div className="mx-auto grid max-w-md grid-cols-8 gap-2">

          {grid.map((c, i) => (
            <motion.div
              key={i}
              layout
              whileHover={{
                scale: 1.2,
                y: -2,
              }}
              className={`aspect-square rounded-md shadow-lg ${COLORS[c]}`}
              animate={{
                opacity: [
                  0.85,
                  1,
                ],
              }}
              transition={{
                duration: 0.4,
              }}
            />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-400">

          {[
            [
              "success",
              "bg-green-400",
            ],

            [
              "lost",
              "bg-red-400",
            ],

            [
              "queued",
              "bg-yellow-400",
            ],

            [
              "retransmit",
              "bg-cyan-400",
            ],
          ].map(([txt, c]) => (
            <span
              key={txt}
              className="flex items-center gap-2"
            >

              <span
                className={`h-3 w-3 rounded-sm ${c}`}
              />

              {txt}
            </span>
          ))}
        </div>
      </LayerCard>

      {/* CONTROLS */}
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">

        {/* LEFT */}
        <LayerCard layer={L}>

          <SectionTitle className="mb-6">
            Transport Controls
          </SectionTitle>

          <div className="flex flex-col gap-6">

            {/* PROTOCOL */}
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">

              <DelayedTooltip
                content="TCP vs UDP behavior."
                delayMs={500}
              >

                <span className="mb-4 block text-lg font-semibold text-white">
                  Protocol
                </span>
              </DelayedTooltip>

              <div className="flex flex-wrap gap-3">

                <PillButton
                  variant={
                    transport.protocol ===
                    "tcp"
                      ? "primary"
                      : "secondary"
                  }
                  accent={
                    t.accent
                  }
                  accentHover={
                    t.accentHover
                  }
                  onClick={() =>
                    setProto("tcp")
                  }
                >
                  TCP Reliable
                </PillButton>

                <PillButton
                  variant={
                    transport.protocol ===
                    "udp"
                      ? "primary"
                      : "secondary"
                  }
                  accent={
                    t.accent
                  }
                  accentHover={
                    t.accentHover
                  }
                  onClick={() =>
                    setProto("udp")
                  }
                >
                  UDP Fast
                </PillButton>
              </div>
            </div>

            {/* LOSS */}
            <SliderField
              layer={L}
              label="Packet Loss"
              tooltip="Packet loss simulation."
              valueDisplay={`${transport.packetLossPercent}%`}
              min={0}
              max={
                transport.protocol ===
                "tcp"
                  ? 30
                  : 70
              }
              value={
                transport.packetLossPercent
              }
              onChange={(e) =>
                setLoss(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* LATENCY */}
            <SliderField
              layer={L}
              label="Latency"
              tooltip="Round-trip latency."
              valueDisplay={`${transport.latencyMs} ms`}
              min={0}
              max={500}
              value={
                transport.latencyMs
              }
              onChange={(e) =>
                setLat(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* WINDOW */}
            {transport.protocol ===
            "tcp" ? (
              <SliderField
                layer={L}
                label="Window Size"
                tooltip="TCP window size."
                valueDisplay={`${(
                  transport.windowSizeBytes /
                  1024
                ).toFixed(0)} KB`}
                min={64 * 1024}
                max={1024 * 1024}
                step={8192}
                value={
                  transport.windowSizeBytes
                }
                onChange={(e) =>
                  setWin(
                    Number(
                      e.target.value
                    )
                  )
                }
              />
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-5">

                <span className="text-lg font-semibold text-white">
                  Out-of-order Delivery
                </span>

                <PillSwitch
                  checked={
                    transport.outOfOrderUdp
                  }
                  onChange={
                    setOo
                  }
                  accent={
                    t.accent
                  }
                  aria-label="UDP ordering"
                />
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">

              <PillButton
                variant="primary"
                accent="#f97316"
                accentHover="#ea580c"
                onClick={() =>
                  congest()
                }
              >
                Simulate Congestion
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

        {/* PROCESS */}
        <LayerCard layer={L}>

          <SectionTitle className="mb-5">
            Process Visual
          </SectionTitle>

          <div className="space-y-5 font-mono text-sm text-gray-300">

            <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-4">

              <p>
                <span className="font-bold text-cyan-300">
                  Source:
                </span>{" "}
                54321
              </p>

              <p className="mt-2">
                <span className="font-bold text-cyan-300">
                  Destination:
                </span>{" "}
                {application.dataType ===
                "http"
                  ? "80 / 443"
                  : "21 / 25"}
              </p>
            </div>

            <div>

              <p className="mb-3 font-bold text-orange-300">
                Sequence Flow
              </p>

              <div className="flex flex-wrap gap-2">

                {Array.from({
                  length: 4,
                }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      opacity:
                        (seqTick +
                          i) %
                          4 ===
                        0
                          ? 1
                          : 0.5,

                      scale:
                        (seqTick +
                          i) %
                          6 ===
                        0
                          ? 1.08
                          : 1,
                    }}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs"
                  >
                    SEQ{" "}
                    {(1000 +
                      i * 140 +
                      seqTick *
                        17) %
                      9000}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

              <p className="font-bold text-green-300">
                Checksum
              </p>

              <p className="mt-2 text-lg">

                {checksumOk
                  ? "✅ Valid"
                  : "❌ Corrupted"}
              </p>
            </div>
          </div>
        </LayerCard>
      </div>

      {/* CHARTS */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* THROUGHPUT */}
        <motion.div
          whileHover={{
            y: -4,
            boxShadow:
              "0 0 35px rgba(34,211,238,0.12)",
          }}
          className="lg:col-span-2"
        >

          <LayerCard layer={L}>

            <DelayedTooltip
              content="Live throughput graph."
              delayMs={500}
            >

              <SectionTitle className="mb-5 cursor-default">
                Throughput vs Time
              </SectionTitle>
            </DelayedTooltip>

            <div className="min-h-[240px] w-full">

              <ResponsiveContainer
                width="100%"
                height={240}
              >

                <AreaChart
                  data={
                    throughputSeries
                  }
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
                    tick={{
                      fill:
                        "#94a3b8",
                      fontSize: 12,
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="#06b6d4"
                    fill="rgba(6,182,212,0.25)"
                    strokeWidth={2}
                  />

                  <RTooltip
                    content={
                      <ChartTooltipContent />
                    }
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </LayerCard>
        </motion.div>

        {/* DELIVERY */}
        <motion.div
          whileHover={{
            y: -4,
            boxShadow:
              "0 0 35px rgba(34,197,94,0.12)",
          }}
        >

          <LayerCard layer={L}>

            <SectionTitle className="mb-5">
              Packet Delivery
            </SectionTitle>

            <div className="min-h-[240px] w-full">

              <ResponsiveContainer
                width="100%"
                height={240}
              >

                <PieChart>

                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={85}
                  >

                    {pieData.map(
                      (_, i) => (
                        <Cell
                          key={i}
                          fill={
                            pieColors[
                              i
                            ]
                          }
                        />
                      )
                    )}
                  </Pie>

                  <RTooltip
                    content={
                      <ChartTooltipContent />
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </LayerCard>
        </motion.div>

        {/* RTX */}
        {transport.protocol ===
        "tcp" ? (
          <motion.div
            whileHover={{
              y: -4,
              boxShadow:
                "0 0 35px rgba(249,115,22,0.12)",
            }}
            className="lg:col-span-3"
          >

            <LayerCard layer={L}>

              <SectionTitle className="mb-5">
                Retransmission Rate
              </SectionTitle>

              <div className="min-h-[240px] w-full">

                <ResponsiveContainer
                  width="100%"
                  height={240}
                >

                  <LineChart
                    data={rtxSeries}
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
                      dataKey="r"
                      stroke="#f97316"
                      strokeWidth={3}
                      dot={false}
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
        ) : null}
      </div>
    </motion.div>
  );
}