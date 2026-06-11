interface LoadingCarProps {
  plate?: string;
}

export function LoadingCar({ plate }: LoadingCarProps) {
  return (
    <div
      className="loading-scene border border-neutral-400 bg-neutral-900 px-4 py-5"
      role="status"
      aria-live="polite"
      aria-label="Consultando vehículo"
    >
      <div className="relative mx-auto h-24 max-w-md">
        <div className="absolute inset-x-0 bottom-0 h-14 overflow-hidden bg-neutral-800">
          <div className="road-surface absolute inset-x-0 bottom-0 h-9 bg-neutral-700" />
          <div className="road-markings absolute bottom-3.5 left-0 h-0.5 w-[200%]" />
          <div className="road-edge absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />
        </div>

        <div className="car-rig absolute bottom-6 left-0">
          <svg viewBox="0 0 120 48" className="h-12 w-auto" aria-hidden="true">
            <ellipse cx="28" cy="40" rx="10" ry="10" className="fill-neutral-950" />
            <ellipse cx="88" cy="40" rx="10" ry="10" className="fill-neutral-950" />
            <g className="wheel" style={{ transformOrigin: "28px 40px" }}>
              <circle cx="28" cy="40" r="7" className="fill-neutral-300" />
              <circle cx="28" cy="40" r="3" className="fill-neutral-500" />
            </g>
            <g className="wheel" style={{ transformOrigin: "88px 40px" }}>
              <circle cx="88" cy="40" r="7" className="fill-neutral-300" />
              <circle cx="88" cy="40" r="3" className="fill-neutral-500" />
            </g>
            <path d="M14 32 L22 18 L38 14 L72 14 L88 18 L104 28 L108 32 Z" className="fill-red-600" />
            <path d="M26 18 L38 16 L52 16 L52 28 L20 30 Z" className="fill-neutral-300" />
            <path d="M56 16 L78 16 L90 22 L94 28 L56 28 Z" className="fill-neutral-400" />
            <rect x="18" y="30" width="86" height="6" className="fill-red-700" />
          </svg>
        </div>
      </div>

      <p className="mt-3 text-center text-sm text-neutral-200">
        Consultando{plate ? <span className="ml-2 font-mono text-white">{plate}</span> : null}
      </p>
    </div>
  );
}
