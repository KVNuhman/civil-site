type SketchProps = {
  className?: string;
};

export function SectionCut({ className }: SketchProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 90"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 60 H1440" stroke="currentColor" />
      <path d="M80 60 V36 H1360 V60" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M80 36 C300 8, 560 8, 720 10 C980 12, 1180 8, 1360 36"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M360 60 V24 M720 60 V12 M1080 60 V24" stroke="currentColor" />
      <path d="M340 60 H380 V74 H340 Z M700 60 H740 V76 H700 Z M1060 60 H1100 V74 H1060 Z" stroke="currentColor" />
    </svg>
  );
}
