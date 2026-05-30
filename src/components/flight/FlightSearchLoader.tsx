"use client";

type Props = {
  /** Route hint, e.g. "LAX → JFK" */
  routeLabel?: string;
};

export function FlightSearchLoader({ routeLabel }: Props) {
  return (
    <div
      className="fixed inset-0 z-[100] flex max-h-[100dvh] items-center justify-center overflow-y-auto bg-[var(--brand-navy)]/45 px-3 py-8 backdrop-blur-md sm:px-4"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative my-auto w-full max-w-md overflow-hidden rounded-3xl border border-blue-100/80 bg-white p-6 shadow-2xl shadow-blue-950/20 sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto flex h-36 w-full max-w-[200px] items-center justify-center">
          <span className="flight-loader-ring absolute inset-2 rounded-full border-2 border-blue-200/80" />
          <span className="flight-loader-ring flight-loader-ring-delay absolute inset-0 rounded-full border-2 border-blue-400/40" />
          <span className="flight-loader-ring flight-loader-ring-delay-2 absolute -inset-2 rounded-full border border-blue-300/30" />

          <div className="flight-loader-plane relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 shadow-lg shadow-blue-900/35">
            <svg
              className="h-8 w-8 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
          </div>
        </div>

        <h2 className="mt-2 text-center text-xl font-semibold tracking-tight text-slate-900">
          Searching flights
        </h2>
        {routeLabel ? (
          <p className="mt-1 text-center text-sm font-medium text-blue-800">{routeLabel}</p>
        ) : null}
        <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
          Comparing fares across our partners — this usually takes a few seconds.
        </p>

        <div className="mt-8 space-y-2">
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/90">
            <div className="flight-loader-bar h-full w-2/5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600" />
          </div>
          <div className="flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="flight-loader-dot h-1.5 w-1.5 rounded-full bg-blue-600"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
