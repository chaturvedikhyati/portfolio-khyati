import Image from "next/image";
import { Monogram } from "@/components/icons/Monogram";
import { cn } from "@/lib/cn";

type PortraitFrameProps = {
  variant: "hero" | "about";
  exists: boolean;
  className?: string;
  priority?: boolean;
};

function Fallback({ large = false }: { large?: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center">
      <Monogram size={large ? 132 : 104} />
      <p className="mono-meta max-w-[15rem] text-cream/60">
        PORTRAIT — public/images/khyati-portrait.jpg
      </p>
    </div>
  );
}

export function PortraitFrame({
  variant,
  exists,
  className,
  priority = false,
}: PortraitFrameProps) {
  if (variant === "hero") {
    return (
      <div
        className={cn(
          "relative aspect-4/5 w-full overflow-hidden bg-terracotta",
          className,
        )}
      >
        {exists ? (
          <Image
            src="/images/khyati-portrait.jpg"
            alt="Portrait of Khyati Chaturvedi"
            fill
            preload={priority}
            sizes="(min-width: 1024px) 36vw, 80vw"
            className="object-cover"
            style={{
              objectPosition: "50% 20%",
              transform: "scale(1.34)",
              transformOrigin: "50% 26%",
              filter: "grayscale(1) contrast(1.12) brightness(1.06) blur(0.3px)",
              mixBlendMode: "multiply",
            }}
          />
        ) : (
          <Fallback />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-0 ring-1 ring-inset ring-ink/10"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative aspect-4/5 w-full", className)}>
      <div aria-hidden="true" className="absolute inset-0 bg-forest" />
      <div
        aria-hidden="true"
        className="absolute right-[4%] top-[2%] aspect-square w-[42%] rounded-full bg-cream"
      />
      <div className="absolute inset-x-[7%] bottom-0 top-[6%] overflow-hidden bg-terracotta">
        {exists ? (
          <Image
            src="/images/khyati-portrait.jpg"
            alt="Portrait of Khyati Chaturvedi"
            fill
            sizes="(min-width: 1024px) 32vw, 90vw"
            className="object-cover"
            style={{
              objectPosition: "50% 12%",
              filter: "sepia(0.12) saturate(1.04) contrast(1.02)",
            }}
          />
        ) : (
          <Fallback large />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-0 ring-1 ring-inset ring-cream/30"
        />
      </div>
    </div>
  );
}
