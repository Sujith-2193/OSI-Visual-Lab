import { motion } from "framer-motion";
import {
  Download,
  GitCompare,
  Activity,
  RotateCcw,
} from "lucide-react";

import { useSimulatorStore } from "../store/simulatorStore";

export function GlobalToolbar() {

  const compareMode =
    useSimulatorStore((s) => s.compareMode);

  const setCompareMode =
    useSimulatorStore(
      (s) => s.setCompareMode
    );

  const packetCaptureOpen =
    useSimulatorStore(
      (s) => s.packetCaptureOpen
    );

  const setPacketCaptureOpen =
    useSimulatorStore(
      (s) => s.setPacketCaptureOpen
    );

  const resetAll =
    useSimulatorStore((s) => s.resetAll);

  const exportSessionJson =
    useSimulatorStore(
      (s) => s.exportSessionJson
    );

  const downloadExport = () => {

    const blob = new Blob(
      [exportSessionJson()],
      {
        type: "application/json",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      `osi-simulator-${Date.now()}.json`;

    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}

      animate={{
        opacity: 1,
      }}

      className="
        flex flex-wrap items-center gap-4
        rounded-sm
        border border-white/10
        bg-white/[0.04]
        p-5
        backdrop-blur-2xl
      "
    >

      <ToolbarButton
        icon={<Download size={18} />}
        label="Export Session"
        onClick={downloadExport}
      />

      <ToolbarButton
        icon={<GitCompare size={18} />}
        label="Compare Layers"
        active={compareMode}
        onClick={() =>
          setCompareMode(!compareMode)
        }
      />

      <ToolbarButton
        icon={<Activity size={18} />}
        label="Live Packet Capture"
        active={packetCaptureOpen}
        onClick={() =>
          setPacketCaptureOpen(
            !packetCaptureOpen
          )
        }
      />

      <ToolbarButton
        icon={<RotateCcw size={18} />}
        label="Reset All"
        danger
        onClick={() => {

          if (
            window.confirm(
              "Reset entire simulation?"
            )
          ) {
            resetAll();
          }
        }}
      />
    </motion.div>
  );
}

function ToolbarButton({
  icon,
  label,
  active,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  danger?: boolean;
  onClick: () => void;
}) {

  return (
    <motion.button
      whileHover={{
        scale: 1.04,
        y: -2,
      }}

      whileTap={{
        scale: 0.96,
      }}

      onClick={onClick}

      className={`
        inline-flex items-center gap-3
        rounded-sm
        px-5 py-3
        text-sm font-semibold
        transition-all duration-300

        ${
          active
            ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-[0_0_30px_rgba(34,211,238,0.35)]"
            : danger
            ? "border border-red-400/20 bg-red-400/10 text-red-300 hover:bg-red-400/20"
            : "border border-white/10 bg-white/[0.03] text-gray-200 hover:border-cyan-400/20 hover:bg-cyan-400/[0.05]"
        }
      `}
    >

      {icon}

      <span>
        {label}
      </span>
    </motion.button>
  );
}