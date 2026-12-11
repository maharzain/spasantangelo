"use client";

import { Menu, MessageCircleHeart, Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { site, sms, tel } from "@/lib/site";

type Item = { href: string; label: string };

/** A <details> menu for phones and tablets. Closes when a link is chosen or Escape is pressed. */
export function MobileMenu({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) ref.current.open = false;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details ref={ref} className="mobile-menu lg:hidden">
      <summary aria-label="Menu">
        <Menu aria-hidden="true" className="menu-open size-6" />
        <X aria-hidden="true" className="menu-close size-6" />
      </summary>
      <div className="mobile-panel">
        <nav aria-label="Mobile">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 grid gap-3">
          <a href={sms("Hi Melissa, I'd like to book a spa visit.")} className="btn btn-rose w-full" onClick={close}>
            <MessageCircleHeart aria-hidden="true" className="size-5" /> Text to book
          </a>
          <a href={tel} className="btn btn-outline w-full" onClick={close}>
            <Phone aria-hidden="true" className="size-4" /> {site.phone.display}
          </a>
        </div>
      </div>
    </details>
  );
}
