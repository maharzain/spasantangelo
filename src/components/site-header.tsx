import { Award, MessageCircleHeart } from "lucide-react";
import { site, sms } from "@/lib/site";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { OpenStatus } from "./open-status";

const nav = [
  { href: "#menu", label: "Spa menu" },
  { href: "#ritual", label: "Build a ritual" },
  { href: "#sound-baths", label: "Sound baths" },
  { href: "#stay", label: "Stay over" },
  { href: "#melissa", label: "Melissa" },
  { href: "#visit", label: "Visit" },
];

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="hidden bg-plum text-[13.5px] text-white/75 md:block">
        <div className="wrap flex h-9 items-center justify-between gap-6">
          <OpenStatus className="status-bar" />
          <p className="flex items-center gap-2">
            <Award aria-hidden="true" className="size-4 text-halo" />
            Voted Best Day Spa · Santa Cruz Sentinel Readers&apos; Choice 2022
          </p>
        </div>
      </div>
      <div className="header-bar">
        <div className="wrap flex h-[68px] items-center justify-between gap-5 lg:h-[80px]">
          <a href="#top" aria-label={`${site.name}, back to top`}>
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="navlink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href={sms("Hi Melissa, I'd like to book a spa visit.")} className="btn btn-rose btn-sm hidden sm:inline-flex">
              <MessageCircleHeart aria-hidden="true" className="size-4" /> Text to book
            </a>
            <MobileMenu items={nav} />
          </div>
        </div>
      </div>
    </header>
  );
}
