import Image from "next/image";
import { images } from "@/lib/images";

/** Their winged-heart mark beside a set wordmark. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo ${light ? "logo-light" : ""}`}>
      <span className="logo-mark">
        <Image src={images.logo} alt="" sizes="64px" priority className="h-full w-full object-contain" />
      </span>
      <span>
        <span className="logo-word block">Spa Santangelo</span>
        <span className="logo-sub block">Day spa · Felton, CA</span>
      </span>
    </span>
  );
}
