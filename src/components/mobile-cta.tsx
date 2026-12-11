import { MessageCircleHeart, Sparkles } from "lucide-react";
import { sms } from "@/lib/site";

export function MobileCta() {
  return (
    <div className="mobile-cta fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-shell/95 p-2 pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <a href="#ritual" className="btn btn-outline px-4">
        <Sparkles aria-hidden="true" className="size-5" /> Build a ritual
      </a>
      <a href={sms("Hi Melissa, I'd like to book a spa visit.")} className="btn btn-rose px-4">
        <MessageCircleHeart aria-hidden="true" className="size-5" /> Text to book
      </a>
    </div>
  );
}
