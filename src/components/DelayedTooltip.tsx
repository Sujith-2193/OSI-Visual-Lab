import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type DelayedTooltipProps = {
  content: ReactNode;
  children: ReactNode;

  /* Delay before opening */
  delayMs?: number;

  /* Wrapper styling */
  className?: string;
};

/*
  Modern telemetry-style tooltip
  aligned with rectangular simulator UI
*/

export function DelayedTooltip({
  content,
  children,
  delayMs = 500,
  className = "inline-flex",
}: DelayedTooltipProps) {

  const [open, setOpen] =
    useState(false);

  const timerRef =
    useRef<
      ReturnType<
        typeof setTimeout
      > | null
    >(null);

  const clearTimer =
    useCallback(() => {

      if (
        timerRef.current
      ) {

        clearTimeout(
          timerRef.current
        );

        timerRef.current =
          null;
      }

    }, []);

  const show =
    useCallback(() => {

      clearTimer();

      timerRef.current =
        setTimeout(
          () =>
            setOpen(true),

          delayMs
        );

    }, [
      clearTimer,
      delayMs,
    ]);

  const hide =
    useCallback(() => {

      clearTimer();

      setOpen(false);

    }, [clearTimer]);

  useEffect(
    () => () => clearTimer(),
    [clearTimer]
  );

  return (
    <div
      className={`
        relative
        ${className}
      `}

      onMouseEnter={show}
      onMouseLeave={hide}

      onFocus={show}
      onBlur={hide}
    >

      {children}

      {open ? (
        <div
          role="tooltip"

          className="
            pointer-events-none

            absolute
            bottom-full
            left-1/2
            z-50

            mb-3

            min-w-0

            -translate-x-1/2
          "
        >

          {/* TOOLTIP BOX */}
          <div
            className="
              relative

              max-w-[280px]

              rounded-md

              border
              border-cyan-400/10

              bg-[#0f172a]/96

              px-4
              py-3

              text-left

              text-[13px]
              font-medium
              leading-relaxed

              text-gray-200

              shadow-[0_10px_30px_rgba(0,0,0,0.35)]

              backdrop-blur-xl
            "
          >

            {/* GLOW */}
            <div
              className="
                absolute
                right-0
                top-0

                h-20
                w-20

                opacity-20

                blur-[50px]
              "
              style={{
                background:
                  "#06b6d4",
              }}
            />

            {/* CONTENT */}
            <div className="relative z-10">
              {content}
            </div>

            {/* ARROW */}
            <div
              className="
                absolute

                left-1/2
                top-full

                h-3
                w-3

                -translate-x-1/2
                rotate-45

                border-r
                border-b

                border-cyan-400/10

                bg-[#0f172a]
              "
              aria-hidden
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}