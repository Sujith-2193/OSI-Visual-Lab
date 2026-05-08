import { useMemo } from "react";
import { motion } from "framer-motion";

import { computePipelineMetrics } from "../lib/pipelineMetrics";

import { useSimulatorStore } from "../store/simulatorStore";

import { DelayedTooltip } from "./DelayedTooltip";

export function CumulativeEffectSidebar() {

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

  const m = useMemo(
    () =>
      computePipelineMetrics(
        full
      ),

    [full]
  );

  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: 40,
      }}

      animate={{
        opacity: 1,
        x: 0,
      }}

      transition={{
        duration: 0.5,
      }}

      className="
        relative
        flex
        w-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-cyan-400/10
        bg-[#081121]/90
        p-6
        backdrop-blur-2xl
      "
    >

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-violet-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10">

        {/* HEADER */}
        <div className="mb-6">

          <div className="mb-3 flex items-center gap-3">

            {/* LIVE DOT */}
            <div className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_18px_rgba(74,222,128,0.9)] animate-pulse" />

            <span className="text-xs uppercase tracking-[0.2em] text-cyan-300">
              Telemetry Stream
            </span>
          </div>

          <DelayedTooltip
            content="Holistic analytics generated dynamically from all OSI layer interactions."
            delayMs={500}
          >

            <h2 className="cursor-default text-3xl font-black tracking-tight text-white">
              OSI Pipeline Analytics
            </h2>

          </DelayedTooltip>

          <p className="mt-3 text-sm leading-relaxed text-gray-400">
            Continuous diagnostic metrics generated dynamically
            from layered protocol interactions.
          </p>
        </div>

        {/* MAIN METRICS */}
        <div className="space-y-5">

          {/* LATENCY */}
          <motion.div
            whileHover={{
              y: -4,

              boxShadow:
                "0 0 30px rgba(249,115,22,0.12)",
            }}

            className="
              rounded-2xl
              border
              border-orange-400/10
              bg-orange-400/[0.04]
              p-5
            "
          >

            <DelayedTooltip
              content="Combined latency generated across processing, routing, transport and signal propagation."
              delayMs={500}
            >

              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-orange-300">
                Propagation Latency
              </p>

            </DelayedTooltip>

            <h3 className="text-5xl font-black text-orange-300">

              {m.totalLatencyMs.toFixed(
                1
              )}

              <span className="ml-2 text-xl text-orange-200/70">
                ms
              </span>

            </h3>

            <div className="mt-5 space-y-3">

              <MetricBreakdown
                label="L7–L5 Processing"
                value={`${m.breakdown.l7to5Ms.toFixed(1)} ms`}
              />

              <MetricBreakdown
                label={`L4 ${transport.protocol.toUpperCase()} Delay`}
                value={`${m.breakdown.l4Ms.toFixed(1)} ms`}
              />

              <MetricBreakdown
                label="L3 Routing"
                value={`${m.breakdown.l3Ms.toFixed(1)} ms`}
              />
            </div>
          </motion.div>

          {/* PERFORMANCE */}
          <SectionTitle
            title="Traffic Performance"
          />

          <MetricCard
            label="Throughput"
            value={`${m.throughputMbps.toFixed(1)} Mbps`}
            tip="Effective payload rate after compression and transport behavior."
            glow="cyan"
          />

          {/* TRANSMISSION */}
          <SectionTitle
            title="Transmission Diagnostics"
          />

          <MetricCard
            label="Packets Sent"
            value={`${m.packetsSent}`}
            tip="Total simulated transmission units."
            glow="cyan"
          />

          <MetricCard
            label="Packets Received"
            value={`${m.packetsReceived}`}
            tip="Successfully delivered packets after transmission processing."
            glow="green"
          />
        </div>
      </div>
    </motion.aside>
  );
}

/* SECTION TITLE */

function SectionTitle({
  title,
}: {
  title: string;
}) {

  return (
    <div className="flex items-center gap-3 pt-3">

      <div className="h-px flex-1 bg-white/10" />

      <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
        {title}
      </span>

      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

/* METRIC CARD */

function MetricCard({
  label,
  value,
  tip,
  glow,
}: {
  label: string;
  value: string;
  tip: string;
  glow: string;
}) {

  const glowStyles: Record<
    string,
    string
  > = {

    cyan:
      "hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]",

    violet:
      "hover:shadow-[0_0_25px_rgba(168,85,247,0.12)]",

    pink:
      "hover:shadow-[0_0_25px_rgba(236,72,153,0.12)]",

    green:
      "hover:shadow-[0_0_25px_rgba(74,222,128,0.12)]",

    orange:
      "hover:shadow-[0_0_25px_rgba(251,146,60,0.12)]",

    red:
      "hover:shadow-[0_0_25px_rgba(248,113,113,0.12)]",
  };

  return (
    <motion.div
      whileHover={{
        y: -3,
        scale: 1.01,
      }}

      className={`
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        p-4
        transition-all
        duration-300
        ${glowStyles[glow]}
      `}
    >

      <div className="flex items-center justify-between gap-4">

        <DelayedTooltip
          content={tip}
          delayMs={500}
        >

          <span className="cursor-help text-sm font-medium text-gray-400">
            {label}
          </span>

        </DelayedTooltip>

        <span className="text-right text-2xl font-black tracking-tight text-white">
          {value}
        </span>
      </div>
    </motion.div>
  );
}

/* METRIC BREAKDOWN */

function MetricBreakdown({
  label,
  value,
}: {
  label: string;
  value: string;
}) {

  return (
    <div
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-white/5
        bg-white/[0.03]
        px-4
        py-3
      "
    >

      <span className="text-sm text-gray-400">
        {label}
      </span>

      <span className="font-semibold text-white">
        {value}
      </span>
    </div>
  );
}