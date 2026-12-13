interface Props {
  className?: string;
}

export default function Wordmark({ className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-tight leading-none select-none ${className}`}
      aria-label="Horizn"
    >
      <span>HORIZN</span>
      <span className="text-accent">.</span>
    </span>
  );
}
