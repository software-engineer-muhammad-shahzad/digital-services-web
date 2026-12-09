import Image from "next/image";
import Link from "next/link";

// Mark is public/logo.png. The wordmark is live text: "PDS" in navy, "Global" in blue.
export default function Logo() {
  return (
    <Link href="/" aria-label="PDS Global, home" className="flex min-w-0 items-center gap-2.5">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white">
        <Image src="/logo.png" alt="" width={245} height={235} priority className="size-11 object-contain" />
      </span>
      <span className="font-heading text-lg leading-none font-bold sm:text-xl">
        <span className="text-text">PDS</span>{" "}
        <span className="text-[#1a6fb5]">Global</span>
      </span>
    </Link>
  );
}
