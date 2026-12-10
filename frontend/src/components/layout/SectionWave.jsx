export default function SectionWave({ fillColor }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-10 w-full sm:h-12"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
    >
      <path
        fill={fillColor}
        d="M0 25 C170 8 300 43 480 34 C650 25 760 10 930 20 C1110 31 1260 42 1440 18 L1440 60 L0 60 Z"
      />
    </svg>
  );
}
