import { motion } from "framer-motion";

import {
  useMemo,
} from "react";

import {
  type ApplicationDataType,
  logBytesFromSliderPosition,
  sliderPositionFromBytes,
  useSimulatorStore,
} from "../store/simulatorStore";

import { getLayerDesign } from "../lib/layerDesign";

import { LayerCard } from "./ds/LayerCard";
import { PillButton } from "./ds/PillButton";
import { PillSwitch } from "./ds/PillSwitch";
import { SectionTitle } from "./ds/SectionTitle";
import { SelectField } from "./ds/SelectField";
import { SliderField } from "./ds/SliderField";

import { DownstreamAlerts } from "./DownstreamAlerts";

const LAYER = 7;

const t =
  getLayerDesign(LAYER);

const MIN_B = 1024;

const MAX_B =
  10 * 1024 * 1024;

function formatBytes(
  n: number
): string {

  if (
    n >=
    1024 * 1024
  ) {

    return `${(
      n /
      (1024 * 1024)
    ).toFixed(2)} MB`;
  }

  if (n >= 1024) {

    return `${(
      n / 1024
    ).toFixed(1)} KB`;
  }

  return `${n} B`;
}

function buildProtocolPreview(
  dataType: ApplicationDataType,
  dataSizeBytes: number,
  rps: number,
  secureTransport: boolean
): string {

  const sizeKb = (
    dataSizeBytes / 1024
  ).toFixed(1);

  if (
    dataType ===
    "http"
  ) {

    const scheme =
      secureTransport
        ? "https"
        : "http";

    const portLine =
      secureTransport
        ? "TLS:443"
        : "HTTP:80";

    return [
      "GET /api/network HTTP/1.1",
      "HOST: gateway.example.net",
      `PROTO: ${scheme}`,
      `PORT: ${portLine}`,
      `PAYLOAD: ${dataSizeBytes}`,
      `REQ_RATE: ${rps}`,
      "",
      "<!-- response -->",
    ].join("\n");
  }

  if (
    dataType ===
    "smtp"
  ) {

    const tls =
      secureTransport
        ? "STARTTLS"
        : "PLAIN SMTP";

    return [
      "EHLO relay.example.net",
      `TLS_MODE: ${tls}`,
      "MAIL FROM:<node>",
      `SIZE=${sizeKb}KB`,
      "DATA",
      "QUIT",
    ].join("\n");
  }

  const ftpTls =
    secureTransport
      ? "AUTH TLS"
      : "FTP CLEAR";

  return [
    "USER network_guest",
    "PASS ********",
    `SECURITY: ${ftpTls}`,
    `SIZE ${dataSizeBytes}`,
    "RETR /datasets/archive.bin",
    "QUIT",
  ].join("\n");
}

function mockClientTitle(
  dataType: ApplicationDataType
): string {

  if (
    dataType ===
    "http"
  ) {

    return "Web Traffic Console";
  }

  if (
    dataType ===
    "smtp"
  ) {

    return "Mail Dispatch Console";
  }

  return "File Transfer Console";
}

export function ApplicationLayer() {

  const application =
    useSimulatorStore(
      (s) =>
        s.application
    );

  const setDataType =
    useSimulatorStore(
      (s) =>
        s.setApplicationDataType
    );

  const setDataSizeBytes =
    useSimulatorStore(
      (s) =>
        s.setApplicationDataSizeBytes
    );

  const setRps =
    useSimulatorStore(
      (s) =>
        s.setApplicationRequestCadenceRps
    );

  const setSecure =
    useSimulatorStore(
      (s) =>
        s.setApplicationSecureTransport
    );

  const resetApplicationLayer =
    useSimulatorStore(
      (s) =>
        s.resetApplicationLayer
    );

  const generateSample =
    useSimulatorStore(
      (s) =>
        s.generateSampleApplicationData
    );

  const sliderPct =
    sliderPositionFromBytes(
      application.dataSizeBytes,
      MIN_B,
      MAX_B
    );

  const preview =
    useMemo(
      () =>
        buildProtocolPreview(
          application.dataType,
          application.dataSizeBytes,
          application.requestCadenceRps,
          application.secureTransport
        ),

      [
        application.dataType,
        application.dataSizeBytes,
        application.requestCadenceRps,
        application.secureTransport,
      ]
    );

  return (
    <motion.div
      className="relative flex flex-col gap-6 overflow-hidden"

      initial={{
        opacity: 0,
        y: 10,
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

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* HERO */}
      <motion.div
        whileHover={{
          y: -3,
          boxShadow:
            "0 0 40px rgba(99,102,241,0.12)",
        }}
      >

        <LayerCard
          layer={LAYER}
          className="glow-border"
        >

          <div className="space-y-5">

            <div className="inline-flex items-center gap-3 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.9)] animate-pulse" />

              <span className="text-xs uppercase tracking-[0.2em] text-indigo-300">
                User Traffic Generation
              </span>
            </div>

            <div>

              <h2 className="text-5xl font-black tracking-tight text-white">
                Application Layer
              </h2>

              <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-gray-400">
                Simulates user-facing
                protocols including
                HTTP requests,
                email transport and
                FTP transfers with
                configurable payload
                generation, request flow
                and TLS-based delivery.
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

              className="mt-4 flex flex-wrap items-center gap-3"
            >

              {[
                "User Request",
                "Protocol Formatting",
                "Payload Generation",
                "Secure Delivery",
              ].map(
                (
                  step,
                  i
                ) => (
                  <div
                    key={step}
                    className="flex items-center gap-3"
                  >

                    <div className="rounded-2xl border border-indigo-400/20 bg-indigo-400/10 px-4 py-3 font-mono text-indigo-300">
                      {step}
                    </div>

                    {i <
                    3 ? (
                      <div className="text-indigo-400">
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

        {/* LEFT */}
        <LayerCard
          layer={LAYER}
        >

          <SectionTitle className="mb-6">
            Traffic Generation Controls
          </SectionTitle>

          <div className="flex flex-col gap-6">

            {/* PROTOCOL */}
            <SelectField
              layer={LAYER}
              label="Application Protocol"
              tooltip="Application protocol selection."
              value={
                application.dataType
              }
              onChange={(e) =>
                setDataType(
                  e.target
                    .value as ApplicationDataType
                )
              }
            >

              <option value="http">
                HTTP Web Traffic
              </option>

              <option value="smtp">
                SMTP Mail Delivery
              </option>

              <option value="ftp">
                FTP File Exchange
              </option>
            </SelectField>

            {/* TLS */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

              <span className="text-lg font-semibold text-white">
                TLS Secure Channel
              </span>

              <PillSwitch
                checked={
                  application.secureTransport
                }
                onChange={
                  setSecure
                }
                accent={
                  t.accent
                }
                aria-label="TLS"
              />
            </div>

            {/* PAYLOAD */}
            <SliderField
              layer={LAYER}
              label="Payload Volume"
              tooltip="Application payload size."
              valueDisplay={formatBytes(
                application.dataSizeBytes
              )}
              min={0}
              max={100}
              step={0.5}
              value={sliderPct}
              onChange={(
                e
              ) => {

                const v =
                  logBytesFromSliderPosition(
                    Number(
                      e.target.value
                    ),
                    MIN_B,
                    MAX_B
                  );

                setDataSizeBytes(
                  v
                );
              }}
            />

            {/* REQUEST RATE */}
            <SliderField
              layer={LAYER}
              label="Traffic Request Rate"
              tooltip="Requests per second."
              valueDisplay={`${application.requestCadenceRps} req/s`}
              min={1}
              max={1000}
              value={
                application.requestCadenceRps
              }
              onChange={(e) =>
                setRps(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">

              <PillButton
                variant="secondary"
                accent={
                  t.accent
                }
                accentHover={
                  t.accentHover
                }
                onClick={() =>
                  resetApplicationLayer()
                }
              >
                Reset
              </PillButton>

              <PillButton
                variant="primary"
                accent={
                  t.accent
                }
                accentHover={
                  t.accentHover
                }
                onClick={() =>
                  generateSample()
                }
              >
                Generate Traffic
              </PillButton>
            </div>
          </div>
        </LayerCard>

        {/* CLIENT */}
        <motion.div
          whileHover={{
            y: -3,
          }}
        >

          <LayerCard
            layer={LAYER}
            className="glow-border"
          >

            {/* WINDOW HEADER */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">

              <span className="h-3 w-3 rounded-full bg-red-400" />

              <span className="h-3 w-3 rounded-full bg-yellow-400" />

              <span className="h-3 w-3 rounded-full bg-green-400" />

              <span className="ml-2 truncate text-sm font-medium text-gray-400">
                {mockClientTitle(
                  application.dataType
                )}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-5">

              {/* GENERATED PAYLOAD */}
              <div>

                <label className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                  Generated Request Payload
                </label>

                <textarea
                  readOnly

                  className="
                    min-h-[120px]
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-white/10
                    bg-[#081121]/80
                    p-4
                    font-mono
                    text-sm
                    leading-relaxed
                    text-cyan-300
                  "

                  value={
                    application.dataType ===
                    "http"

                      ? `GET https://gateway.example.net/api/traffic?q=osi+model`

                      : application.dataType ===
                        "smtp"

                      ? `To: ops@example.net\nSubject: Network Status Update`

                      : `get /mirror/releases/network_build.tar`
                  }
                />
              </div>

              {/* PROTOCOL PREVIEW */}
              <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-5">

                <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Protocol Transmission Preview
                </div>

                <pre className="overflow-auto whitespace-pre-wrap break-all font-mono text-sm leading-relaxed text-cyan-200">
                  {preview}
                </pre>
              </div>
            </div>
          </LayerCard>
        </motion.div>
      </div>
    </motion.div>
  );
}