export default function BellCurve({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 60" className={className} style={{ opacity: 0.07 }}>
      <path
        d="M0,58 C20,58 30,55 50,50 C70,42 80,20 100,5 C120,20 130,42 150,50 C170,55 180,58 200,58"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M0,58 C20,58 30,55 50,50 C70,42 80,20 100,5 C120,20 130,42 150,50 C170,55 180,58 200,58 L200,60 L0,60 Z"
        fill="currentColor"
        opacity="0.3"
      />
    </svg>
  );
}
