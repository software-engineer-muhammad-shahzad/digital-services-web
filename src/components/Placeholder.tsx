// Dashed box standing in for a photo. Replace with <Image> from "next/image" and real alt text.
export default function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`grid place-items-center rounded-lg border-2 border-dashed border-line bg-surface p-6 text-center text-sm font-semibold text-muted ${className}`}
    >
      [PHOTO PLACEHOLDER] {label}
    </div>
  );
}
