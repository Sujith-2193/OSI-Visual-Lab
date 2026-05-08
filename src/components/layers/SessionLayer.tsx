import { motion } from "framer-motion";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { computePipelineMetrics } from "../../lib/pipelineMetrics";

import { useSimulatorStore } from "../../store/simulatorStore";

import { LayerCard } from "../ds/LayerCard";
import { SectionTitle } from "../ds/SectionTitle";

import { DownstreamAlerts } from "../DownstreamAlerts";

const L = 5;

export function SessionLayer() {

  const session =
    useSimulatorStore(
      (s) => s.session
    );

  const faultPulse =
    useSimulatorStore(
      (s) =>
        s.session.faultPulse
    );

  const application =
    useSimulatorStore(
      (s) => s.application
    );

  const presentation =
    useSimulatorStore(
      (s) => s.presentation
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

  const [
    bytesTransferred,
    setBytesTransferred,
  ] = useState(0);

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

  useEffect(() => {

    const id =
      window.setInterval(() => {

        setBytesTransferred(
          (b) => {

            const next =
              b +
              Math.round(
                metrics.goodputMbps *
                  25 +
                  Math.random() *
                    40
              );

            return (
              next %
              (5 *
                1024 *
                1024)
            );
          }
        );
      }, 1000);

    return () =>
      window.clearInterval(id);

  }, [
    metrics.goodputMbps,
  ]);

  useEffect(() => {

    if (faultPulse > 0) {

      setBytesTransferred(
        (b) =>
          Math.floor(
            b * 0.3
          )
      );
    }

  }, [faultPulse]);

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

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-pink-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* HERO */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow:
            "0 0 40px rgba(236,72,153,0.12)",
        }}
      >

        <LayerCard
          layer={L}
          className="glow-border"
        >

          <div className="space-y-5">

            <div className="inline-flex items-center gap-3 rounded-full border border-pink-400/20 bg-pink-400/10 px-4 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.9)] animate-pulse" />

              <span className="text-xs uppercase tracking-[0.2em] text-pink-300">
                Persistent Communication Management
              </span>
            </div>

            <div>

              <h2 className="text-5xl font-black tracking-tight text-white">
                Session Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Handles active communication
                sessions, synchronization,
                checkpoint recovery and
                continuous dialog management
                between connected systems.
              </p>
            </div>

            {/* SESSION PIPELINE */}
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
                "Initialize",
                "Authenticate",
                "Transfer",
                "Checkpoint",
                "Recover",
              ].map(
                (
                  step,
                  i
                ) => (
                  <div
                    key={step}
                    className="flex items-center gap-3"
                  >

                    <div className="rounded-2xl border border-pink-400/20 bg-pink-400/10 px-4 py-3 font-mono text-pink-300">
                      {step}
                    </div>

                    {i <
                    4 ? (
                      <div className="text-pink-400">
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

      {/* SESSION STATUS */}
      <LayerCard
        layer={L}
        className="glow-border"
      >

        <SectionTitle className="mb-5">
          Session Lifecycle
        </SectionTitle>

        <div className="relative flex flex-wrap items-center gap-3">

          {[
            "Open",
            "Handshake",
            "Validated",
            "Streaming",
            "Recovery",
            "Closed",
          ].map(
            (
              step,
              i
            ) => (
              <motion.div
                key={step}

                initial={{
                  opacity: 0.5,
                  y: 6,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay:
                    i * 0.08,
                }}

                whileHover={{
                  scale: 1.06,
                }}

                className="flex flex-1 items-center gap-2"
              >

                <div className="rounded-full border border-pink-400/20 bg-pink-400/10 px-4 py-3 font-semibold text-pink-300 shadow-lg">

                  {step}
                </div>

                {i < 5 ? (
                  <div className="h-[2px] flex-1 bg-gradient-to-r from-pink-400 to-cyan-400" />
                ) : null}
              </motion.div>
            )
          )}
        </div>

        {/* LIVE METRICS */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border border-pink-400/10 bg-pink-400/[0.04] p-5">

            <p className="text-sm text-pink-300 font-semibold">
              Data Transferred
            </p>

            <p className="mt-3 text-2xl font-black text-white">
              {(
                bytesTransferred /
                1024
              ).toFixed(1)} KB
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-5">

            <p className="text-sm text-cyan-300 font-semibold">
              Throughput
            </p>

            <p className="mt-3 text-2xl font-black text-white">
              {metrics.goodputMbps.toFixed(1)} Mbps
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/10 bg-violet-400/[0.04] p-5">

            <p className="text-sm text-violet-300 font-semibold">
              Session Timeout
            </p>

            <p className="mt-3 text-2xl font-black text-white">
              {session.sessionTimeoutSec}s
            </p>
          </div>
        </div>
      </LayerCard>
    </motion.div>
  );
}

