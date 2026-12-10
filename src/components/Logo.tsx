import Image from "next/image";
import Link from "next/link";

// Mark is public/logo.png. The wordmark is live text: "PDS" in navy, "Global" in blue.
// `light` is for dark backgrounds (the footer).
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="PDS Global, home" className="group flex min-w-0 items-center gap-2.5">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
        <Image src="/logo.png" alt="" width={245} height={235} priority className="size-11 object-contain" />
      </span>
      <span className="font-heading text-lg leading-none font-bold sm:text-xl">
        <span className={light ? "text-white" : "text-text"}>PDS</span>{" "}
        <span className={light ? "text-[#7fedff]" : "text-[#1a6fb5]"}>Global</span>
      </span>
    </Link>
  );
}
