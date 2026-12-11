// Every photo comes from spasantangelo.com (their own photos and the artwork on their service pages).
import antiAging from "@/assets/spa/anti-aging.webp";
import auraCleanse from "@/assets/spa/aura-cleanse.webp";
import awardSentinel from "@/assets/spa/award-sentinel-2022.webp";
import biowell from "@/assets/spa/biowell.webp";
import birthday from "@/assets/spa/birthday.webp";
import bodyworkSoundFoot from "@/assets/spa/bodywork-sound-foot.webp";
import buddhaRoom from "@/assets/spa/buddha-room.webp";
import chakra from "@/assets/spa/chakra.webp";
import cottage from "@/assets/spa/cottage.webp";
import crystalBowls from "@/assets/spa/crystal-bowls.webp";
import haloSalt from "@/assets/spa/halo-salt.webp";
import heart from "@/assets/spa/heart.webp";
import infraredSauna from "@/assets/spa/infrared-sauna.webp";
import logo from "@/assets/spa/logo.webp";
import melissa from "@/assets/spa/melissa.webp";
import melissaBodywork from "@/assets/spa/melissa-bodywork.webp";
import oracle from "@/assets/spa/oracle.webp";
import overnightNight from "@/assets/spa/overnight-night.webp";
import redLight from "@/assets/spa/red-light.webp";
import redwoods from "@/assets/spa/redwoods.webp";
import saltSaunaSomatic from "@/assets/spa/salt-sauna-somatic.webp";
import smoothieFacial from "@/assets/spa/smoothie-facial.webp";
import smoothieMask from "@/assets/spa/smoothie-mask.webp";
import soundBath from "@/assets/spa/sound-bath.webp";
import spartieSound from "@/assets/spa/spartie-sound.webp";
import spartieSpa from "@/assets/spa/spartie-spa.webp";
import wedding from "@/assets/spa/wedding.webp";
import type { GroupId } from "./site";

export const images = {
  antiAging,
  auraCleanse,
  awardSentinel,
  biowell,
  birthday,
  bodyworkSoundFoot,
  buddhaRoom,
  chakra,
  cottage,
  crystalBowls,
  haloSalt,
  heart,
  infraredSauna,
  logo,
  melissa,
  melissaBodywork,
  oracle,
  overnightNight,
  redLight,
  redwoods,
  saltSaunaSomatic,
  smoothieFacial,
  smoothieMask,
  soundBath,
  spartieSound,
  spartieSpa,
  wedding,
};

export const groupImages: Record<GroupId, { src: (typeof images)[keyof typeof images]; alt: string }> = {
  bodywork: { src: images.bodyworkSoundFoot, alt: "Hands resting on a guest's feet beside a singing bowl and candles" },
  facials: { src: images.smoothieFacial, alt: "A guest relaxing during a Smoothie 4 Your Face facial" },
  energy: { src: images.soundBath, alt: "A singing bowl on still water under a column of chakra lights" },
  heat: { src: images.saltSaunaSomatic, alt: "A guest resting in a warm cedar sauna with salt steam" },
  celebrate: { src: images.spartieSpa, alt: "Friends in spa robes laughing around a fire pit" },
};
