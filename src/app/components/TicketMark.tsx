// Logo BixTix : un billet avec ses encoches et sa ligne detachable
export function TicketMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 16"
      width="22"
      height="16"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.5 0H19.5A2.5 2.5 0 0 1 22 2.5V5A3 3 0 0 0 22 11V13.5A2.5 2.5 0 0 1 19.5 16H2.5A2.5 2.5 0 0 1 0 13.5V11A3 3 0 0 0 0 5V2.5A2.5 2.5 0 0 1 2.5 0Z"
        fill="currentColor"
      />
      <path
        d="M15.5 3V13"
        stroke="var(--color-ticket)"
        strokeWidth="1.5"
        strokeDasharray="1.5 1.5"
      />
    </svg>
  );
}
