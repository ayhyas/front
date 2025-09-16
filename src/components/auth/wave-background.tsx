export function WaveBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <svg
        className="absolute left-[calc(50%+3rem)] top-10 h-[42.375rem] w-[37.5rem] -translate-x-1/2 stroke-gray-900/10 [mask-image:radial-gradient(closest-side,white,transparent)] dark:stroke-white/10"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="gradient"
            x1="50%"
            x2="50%"
            y1="0%"
            y2="100%"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0066FF" stopOpacity="0" offset="0%" />
            <stop stopColor="#0066FF" stopOpacity=".05" offset="50%" />
            <stop stopColor="#0066FF" stopOpacity="0" offset="100%" />
          </linearGradient>
        </defs>
        <circle
          cx="400"
          cy="400"
          r="100"
          className="animate-[wave_4s_ease-in-out_infinite]"
          fill="url(#gradient)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <circle
          cx="400"
          cy="400"
          r="200"
          className="animate-[wave_4s_ease-in-out_infinite_200ms]"
          fill="url(#gradient)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <circle
          cx="400"
          cy="400"
          r="300"
          className="animate-[wave_4s_ease-in-out_infinite_400ms]"
          fill="url(#gradient)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}