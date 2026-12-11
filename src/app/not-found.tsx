import Link from "next/link";
import { Sparkle } from "@/components/icons/Sparkle";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center bg-forest px-6 text-center text-cream">
      <Sparkle size={40} className="text-vermilion" />
      <h1 className="font-display-black mt-8 text-[clamp(3rem,12vw,7rem)] leading-none text-sand">
        Lost?
      </h1>
      <p className="mt-5 max-w-[34ch] text-[1.0625rem] leading-relaxed text-cream/75">
        This page does not exist. The portfolio itself is one page, and it is right
        here.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-cream px-6 py-3 text-[0.9375rem] font-semibold text-ink transition-transform duration-[180ms] hover:-translate-y-0.5"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
