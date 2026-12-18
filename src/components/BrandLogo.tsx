import Link from "next/link";

interface BrandLogoProps {
  inverted?: boolean;
}

export default function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group shrink-0 w-fit">
      <img
        src={inverted ? "/images/pc-logo-footer.png" : "/images/pc-logo.png"}
        alt="Professional Computers logo"
        className="h-7 sm:h-8 w-auto object-contain shrink-0 transition-transform group-hover:scale-105"
      />
      <div className="leading-tight">
        <div
          className={`font-extrabold text-[16px] sm:text-[17px] tracking-tight ${
            inverted ? "text-white" : "text-[#0f1e3a]"
          }`}
        >
          Professional
          <span className="block -mt-0.5">Computers</span>
        </div>
        <div
          className={`text-[10px] font-medium tracking-wide whitespace-nowrap ${
            inverted ? "text-blue-200" : "text-[#4b5e7c]"
          }`}
        >
          A Division of The Data Dot
        </div>
      </div>
    </Link>
  );
}
