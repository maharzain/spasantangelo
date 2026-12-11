import { Mail, MapPin, MessageCircleHeart } from "lucide-react";
import { fullAddress, hours, site, sms } from "@/lib/site";
import { Logo } from "./logo";
import { SocialIcon } from "./social-icons";

const links = [
  { href: "#menu", label: "Spa menu" },
  { href: "#ritual", label: "Ritual builder" },
  { href: "#circuit", label: "The Reset Circuit" },
  { href: "#sound-baths", label: "Sound baths" },
  { href: "#stay", label: "Overnight stays" },
  { href: "#melissa", label: "Meet Melissa" },
  { href: "#gifts", label: "Gift cards" },
  { href: "#faq", label: "FAQ" },
];

const socials = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
  { key: "tiktok", label: "TikTok" },
  { key: "yelp", label: "Yelp" },
] as const;

export function SiteFooter() {
  return (
    <footer className="footer bg-plum pb-28 pt-16 text-white/75 lg:pb-10 lg:pt-20">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          <div>
            <Logo light />
            <p className="heading mt-6 text-[30px] italic text-white">Breathe ~ Relax ~ Enjoy</p>
            <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed">
              A women-owned day spa for bodywork, energy work and sound healing in Felton, California, since {site.founded}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={site.social[s.key]}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-petal hover:text-petal"
                    aria-label={`${site.name} on ${s.label}`}
                  >
                    <SocialIcon name={s.key} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-title">Visit</p>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <a href={site.google} target="_blank" rel="noopener" className="flex gap-3 hover:text-white">
                  <MapPin aria-hidden="true" className="mt-1 size-4 flex-none text-petal" />
                  {fullAddress}
                </a>
              </li>
              <li>
                <a href={sms()} className="flex gap-3 hover:text-white">
                  <MessageCircleHeart aria-hidden="true" className="mt-1 size-4 flex-none text-petal" />
                  Text {site.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white">
                  <Mail aria-hidden="true" className="mt-1 size-4 flex-none text-petal" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-title">Appointment hours</p>
            <ul className="mt-5 space-y-1.5 text-[15px]">
              {hours
                .filter((h) => h.open !== undefined)
                .map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                    <span>{h.day}</span>
                    <span className="text-white">{h.label}</span>
                  </li>
                ))}
              <li className="pt-1 text-[14px] text-white/55">Monday and Wednesday closed. By appointment only.</li>
            </ul>
          </div>

          <div>
            <p className="footer-title">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px] lg:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2006–2026 {site.name}. Spa services are for relaxation and wellbeing, not a substitute for medical care.
          </p>
          <p>
            Created by{" "}
            <a href="https://devibi.com" target="_blank" rel="noopener" className="font-semibold text-white/80 hover:text-white">
              Devibi
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
