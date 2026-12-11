import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BedDouble,
  CloudRain,
  Dog,
  Navigation,
  Flame,
  Footprints,
  Gift,
  Heart,
  Leaf,
  Mail,
  MapPin,
  MessageCircleHeart,
  ScanHeart,
  Sparkles,
  Quote,
  Sun,
  Users,
  Waves,
} from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { OpenStatus } from "@/components/open-status";
import { RitualBuilder } from "@/components/ritual-builder";
import { RitualButton } from "@/components/ritual-button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ServiceTabs } from "@/components/service-tabs";
import { UpcomingEvents } from "@/components/upcoming-events";
import { images } from "@/lib/images";
import {
  awards,
  bioWell,
  faqs,
  fullAddress,
  hoursSummary,
  quotes,
  site,
  sms,
  stay,
  team,
  weeklySoundBath,
} from "@/lib/site";

const marquee = [
  "Intuitive bodywork",
  "Smoothie 4 Your Face",
  "Sound baths",
  "Infrared sauna",
  "HALO salt therapy",
  "Red Light Lounge",
  "Reiki",
  "Chakra balancing",
  "Bio-Well scans",
  "Aloe body wraps",
  "Sparties",
  "Overnight stays",
];

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`Spa Santangelo, ${fullAddress}`)}&output=embed`;

export default function Home() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section id="top" className="hero overflow-hidden">
        <div className="wrap grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pb-24 lg:pt-16">
          <div>
            <p className="eyebrow">
              Day spa · Felton, CA · Since {site.founded}
            </p>
            <h1 className="heading hero-title mt-6 text-ink">
              Felton&apos;s award-winning <em>day spa</em> under the redwoods
            </h1>
            <p className="lede mt-6 max-w-[54ch]">
              Intuitive bodywork, Smoothie 4 Your Face facials, sound baths,
              infrared sauna and salt therapy with Melissa Santangelo and her
              team, just minutes from Santa Cruz and Scotts Valley.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#ritual" className="btn btn-rose">
                <Sparkles aria-hidden="true" className="size-5" /> Build your
                spa ritual
              </a>
              <a
                href={sms("Hi Melissa, I'd like to book a spa visit.")}
                className="btn btn-outline"
              >
                <MessageCircleHeart aria-hidden="true" className="size-5" />{" "}
                Text {site.phone.display}
              </a>
            </div>
            <p className="mt-4 text-[14.5px] text-body">
              By appointment, Tuesday to Sunday.{" "}
              <a
                href="#menu"
                className="font-semibold text-ink underline underline-offset-4"
              >
                See prices
              </a>
            </p>
            <ul className="hero-trust mt-10">
              <li>
                <span className="trust-icon">
                  <Award aria-hidden="true" className="size-5" />
                </span>
                <span className="leading-tight">
                  Best Day Spa
                  <span className="block text-[13px] font-medium text-body">
                    Santa Cruz Sentinel 2022
                  </span>
                </span>
              </li>
              <li>
                <span className="trust-icon">
                  <Leaf aria-hidden="true" className="size-5" />
                </span>
                <span className="leading-tight">
                  Women-owned
                  <span className="block text-[13px] font-medium text-body">
                    Healing since {site.founded}
                  </span>
                </span>
              </li>
              <li>
                <span className="trust-icon">
                  <ScanHeart aria-hidden="true" className="size-5" />
                </span>
                <span className="leading-tight">
                  Free Bio-Well scan
                  <span className="block text-[13px] font-medium text-body">
                    With any session
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div className="hero-media">
            <div className="hero-arch">
              <Image
                src={images.cottage}
                alt="The Balance studio cottage at Spa Santangelo, framed by plants and redwoods"
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 500px, 92vw"
                className="h-full w-full object-cover object-[42%_center]"
              />
            </div>
            <div className="hero-badge">
              <Image
                src={images.heart}
                alt=""
                sizes="136px"
                className="h-auto w-full rounded-full bg-white p-2"
              />
            </div>
            <div className="hero-chip">
              <Award aria-hidden="true" className="size-6 text-halo" />
              <span className="text-[13.5px] font-bold leading-tight">
                Best of San Lorenzo
                <span className="block font-medium text-white/70">
                  Valley, 2022 &amp; 2023
                </span>
              </span>
            </div>
            <div className="hero-card">
              <div className="flex items-center gap-3.5">
                <span className="hero-avatar">
                  <Image
                    src={images.melissa}
                    alt="Melissa Santangelo"
                    sizes="52px"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-[19px] text-ink">
                    Melissa Santangelo
                  </span>
                  <span className="block text-[13.5px] text-body">
                    Founder, &ldquo;The Groovy Goddess&rdquo;
                  </span>
                </span>
              </div>
              <OpenStatus className="mt-3" />
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((set) => (
              <div key={set} className="marquee-set">
                {marquee.map((m) => (
                  <span key={m} className="marquee-item">
                    {m}
                    <span className="marquee-dot">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio-Well offer */}
      <section
        id="offer"
        aria-labelledby="offer-title"
        className="section-tight"
      >
        <div className="wrap">
          <div className="offer reveal">
            <div className="offer-media">
              <Image
                src={images.biowell}
                alt="Bio-Well energy scan results on a screen beside the scanning device"
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-full w-full object-cover object-[78%_center]"
              />
              <span className="offer-ribbon">Limited time</span>
            </div>
            <div className="offer-body">
              <p className="eyebrow eyebrow-light">New at the spa</p>
              <h2
                id="offer-title"
                className="heading mt-4 text-[40px] text-white sm:text-[52px]"
              >
                A free <em>Bio-Well scan</em> with your session
              </h2>
              <div className="mt-6 flex items-end gap-4">
                <p className="offer-price">Free</p>
                <p className="was">${bioWell.was}</p>
              </div>
              <ul className="offer-steps mt-8">
                <li>
                  <ScanHeart aria-hidden="true" className="size-5" /> A quick
                  fingertip scan before your energy or bodywork session
                </li>
                <li>
                  <Sparkles aria-hidden="true" className="size-5" /> Melissa
                  reads the results to guide your session
                </li>
                <li>
                  <Waves aria-hidden="true" className="size-5" /> A second scan
                  afterwards, so you can compare
                </li>
                <li>
                  <Mail aria-hidden="true" className="size-5" /> A detailed
                  report of both scans, by email
                </li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#ritual" className="btn btn-petal">
                  Add it to a session{" "}
                  <ArrowRight aria-hidden="true" className="size-5" />
                </a>
                <a
                  href={sms(
                    "Hi Melissa, I'd like a session with the free Bio-Well scan.",
                  )}
                  className="btn btn-ghost-light"
                >
                  <MessageCircleHeart aria-hidden="true" className="size-5" />{" "}
                  Text to claim
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" aria-labelledby="menu-title" className="section">
        <div className="wrap">
          <div className="reveal grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">Spa menu &amp; prices</p>
              <h2 id="menu-title" className="heading h2 mt-5 text-ink">
                Massage, facials and <em>sound healing</em> in Felton
              </h2>
            </div>
            <p className="lede">
              Every price is on the page. Pick a treatment to build your ritual,
              prepay it as a gift, or text Melissa and she will help you choose.
            </p>
          </div>
          <ServiceTabs />
        </div>
      </section>

      {/* Ritual builder */}
      <section
        id="ritual"
        aria-labelledby="ritual-title"
        className="section bg-blush/60"
      >
        <div className="wrap">
          <div className="reveal mx-auto max-w-[760px] text-center">
            <p className="eyebrow justify-center">Ritual builder</p>
            <h2 id="ritual-title" className="heading h2 mt-5 text-ink">
              Build your <em>ritual</em>, then text it
            </h2>
            <p className="lede mx-auto mt-5 max-w-[56ch]">
              Choose a session, add sauna, salt or red light, and see the total
              before you book. One tap sends the whole plan to Melissa.
            </p>
          </div>
          <div className="mt-8 lg:mt-10">
            <RitualBuilder />
          </div>
        </div>
      </section>

      {/* Reset Circuit */}
      <section id="circuit" aria-labelledby="circuit-title" className="section">
        <div className="wrap">
          <div className="circuit reveal">
            <div className="circuit-media">
              <Image
                src={images.infraredSauna}
                alt="A warm cedar infrared sauna with a glass door"
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-12 xl:p-16">
              <p className="eyebrow">The Reset Circuit · $135</p>
              <h2
                id="circuit-title"
                className="heading mt-4 text-[40px] text-ink sm:text-[52px]"
              >
                Two hours back to <em>balance</em>
              </h2>
              <p className="mt-4 max-w-[48ch] text-body">
                A self-paced spa circuit to cleanse, restore and renew. Book for
                yourself, or add a second pass and bring someone you love.
              </p>
              <ol className="circuit-steps mt-8">
                {[
                  {
                    icon: Sun,
                    t: "Red Light Lounge",
                    d: "30 minutes on a massage mat between red light panels",
                  },
                  {
                    icon: Flame,
                    t: "Infrared sauna with HALO salt",
                    d: "Deep warmth and dry salt air",
                  },
                  {
                    icon: CloudRain,
                    t: "Cold rain shower",
                    d: "A bright, cool rinse to wake everything up",
                  },
                  {
                    icon: Footprints,
                    t: "Foot soak",
                    d: "Settle in and let the circuit sink in",
                  },
                ].map((s) => (
                  <li key={s.t}>
                    <span className="circuit-dot">
                      <s.icon aria-hidden="true" className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display text-[22px] leading-tight text-ink">
                        {s.t}
                      </span>
                      <span className="block text-[15px] text-body">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <RitualButton service="reset-circuit" className="btn btn-rose">
                  Plan my circuit{" "}
                  <ArrowRight aria-hidden="true" className="size-5" />
                </RitualButton>
                <a
                  href="https://spasantangelo.com/product/spacircuit/"
                  target="_blank"
                  rel="noopener"
                  className="btn btn-outline"
                >
                  Buy as a gift{" "}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sound baths */}
      <section
        id="sound-baths"
        aria-labelledby="sound-title"
        className="section sound text-white/80"
      >
        <div className="wrap grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="reveal mx-auto w-full max-w-[440px]">
            <div className="sound-photo">
              <Image
                src={images.crystalBowls}
                alt="A blue crystal singing bowl and tuning forks on a table at the spa"
                placeholder="blur"
                sizes="(min-width: 1024px) 440px, 90vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow eyebrow-light">
              Sound baths &amp; meditation
            </p>
            <h2 id="sound-title" className="heading h2 mt-5 text-white">
              Sound baths in the <em>Santa Cruz Mountains</em>
            </h2>
            <p className="mt-5 max-w-[56ch] text-[18px] leading-relaxed">
              Lie back as crystal and Tibetan bowls wash over you. Melissa
              guides you through her Mystic Meditations, from Chakra Balance to
              Letting Go to Finding Joy, with gentle yoga and Reiki along the
              way.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/5 p-5">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-petal">
                  Every weekend
                </p>
                <p className="mt-2 font-display text-[22px] leading-tight text-white">
                  {weeklySoundBath.days}
                </p>
                <p className="mt-1 text-[14.5px]">{weeklySoundBath.time}</p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/5 p-5">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-petal">
                  Per person
                </p>
                <p className="mt-2 font-display text-[22px] leading-tight text-white">
                  ${weeklySoundBath.price}
                </p>
                <p className="mt-1 text-[14.5px]">80-minute experience</p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/5 p-5">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-petal">
                  Private
                </p>
                <p className="mt-2 font-display text-[22px] leading-tight text-white">
                  Couples or up to 6
                </p>
                <p className="mt-1 text-[14.5px]">Ask for your own date</p>
              </div>
            </div>

            <p className="mt-10 text-[13px] font-bold uppercase tracking-[0.16em] text-white/55">
              Special dates
            </p>
            <UpcomingEvents />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={sms("Hi Melissa, I'd like to join a weekend sound bath.")}
                className="btn btn-petal"
              >
                <MessageCircleHeart aria-hidden="true" className="size-5" />{" "}
                Save my spot
              </a>
              <a
                href={site.events}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost-light"
              >
                All events and tickets{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Melissa */}
      <section id="melissa" aria-labelledby="melissa-title" className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="reveal relative mx-auto w-full max-w-[460px]">
            <div className="story-photo">
              <Image
                src={images.melissaBodywork}
                alt="Melissa Santangelo giving a bodywork session"
                placeholder="blur"
                sizes="(min-width: 1024px) 460px, 90vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="story-portrait">
              <Image
                src={images.melissa}
                alt="Portrait of Melissa Santangelo"
                sizes="160px"
                className="h-auto w-full"
              />
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow">Meet Melissa, the Groovy Goddess</p>
            <h2 id="melissa-title" className="heading h2 mt-5 text-ink">
              From a garage studio to <em>Santa Cruz&apos;s best</em> day spa
            </h2>
            <div className="mt-6 space-y-4 text-[17.5px] leading-relaxed text-body">
              <p>
                Melissa found yoga during the hardest chapter of her life, as a
                young single mom starting over. It changed everything. She
                trained at Cypress Health Institute, graduating in{" "}
                {site.founded}, and became a certified yoga and Pilates teacher.
              </p>
              <p>
                She opened Balance Studio in a 690-square-foot garage in Felton.
                Two decades later it is Spa Santangelo: a garden spa, a team of
                licensed bodywork therapists, and a place guests call their
                private oasis.
              </p>
            </div>
            <blockquote className="doc-quote mt-8">
              &ldquo;People tell me they feel the magic in this space. When you
              are here, it&apos;s your own private oasis.&rdquo;
            </blockquote>

            <ul className="mt-8 border-t border-line">
              {team.map((p) => (
                <li key={p.name} className="team-row">
                  <span className="team-initial" aria-hidden="true">
                    {p.name[0]}
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{p.name}</span>
                    <span className="block text-[15px] text-body">
                      {p.role} · {p.note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] text-body">
              Melissa is also the author of <em>The Key to Life Is Balance</em>{" "}
              and <em>Spa-Cipes: The Spa Cookbook</em>, and an ordained wedding
              officiant.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews + awards */}
      <section
        id="reviews"
        aria-labelledby="reviews-title"
        className="section bg-cream"
      >
        <div className="wrap">
          <div className="reveal grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow">Guests &amp; awards</p>
              <h2 id="reviews-title" className="heading h2 mt-5 text-ink">
                Voted Santa Cruz&apos;s <em>best day spa</em>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={site.social.yelp}
                target="_blank"
                rel="noopener"
                className="btn btn-outline btn-sm"
              >
                Read reviews on Yelp{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={site.google}
                target="_blank"
                rel="noopener"
                className="btn btn-outline btn-sm"
              >
                See us on Google{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {awards.map((a) => (
              <div key={a.title} className="award reveal">
                <span className="award-icon">
                  <Award aria-hidden="true" className="size-6" />
                </span>
                <span>
                  <span className="block font-display text-[22px] leading-tight text-ink">
                    {a.title}
                  </span>
                  <span className="block text-[15px] text-body">
                    {a.detail}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <ul
            className="swipe mt-6 gap-5 lg:grid lg:grid-cols-3"
            aria-label="Guest quotes"
          >
            {quotes.map((q) => (
              <li key={q.name} className="quote-card reveal">
                <Quote
                  aria-hidden="true"
                  className="size-8 fill-current text-petal"
                />
                <p className="mt-4 flex-1 font-display text-[21px] leading-snug text-ink">
                  &ldquo;{q.text}&rdquo;
                </p>
                <p className="mt-6 flex items-center gap-3">
                  <span className="team-initial" aria-hidden="true">
                    {q.name[0]}
                  </span>
                  <span className="leading-tight">
                    <span className="block font-bold text-ink">{q.name}</span>
                    <span className="block text-[14px] text-body">
                      {q.note}
                    </span>
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stay */}
      <section id="stay" aria-labelledby="stay-title" className="section">
        <div className="wrap">
          <div className="stay reveal">
            <div className="stay-media">
              <Image
                src={images.overnightNight}
                alt="The spa garden at night, lit with colored string lights"
                placeholder="blur"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-12">
              <p className="eyebrow eyebrow-light">Overnight stays</p>
              <h2
                id="stay-title"
                className="heading mt-4 text-[40px] text-white sm:text-[50px]"
              >
                Wake up in the <em>redwoods</em>
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed">
                Book an evening treatment, then stay the night in {stay.name}. $
                {stay.price} a night for up to {stay.guests} guests, check-in{" "}
                {stay.checkIn}, check-out {stay.checkOut}.
              </p>
              <ul className="mt-6 space-y-3">
                {stay.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15.5px]">
                    <BedDouble
                      aria-hidden="true"
                      className="mt-0.5 size-5 flex-none text-petal"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={stay.url}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-petal"
                >
                  Book the Buddha Room{" "}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
                <a
                  href={site.airbnb.stay}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-ghost-light"
                >
                  View on Airbnb{" "}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="reveal mt-10 grid gap-4 lg:grid-cols-[auto_1fr_1fr] lg:items-center">
            <p className="max-w-[24ch] font-display text-[24px] leading-tight text-ink">
              Also bookable on <em className="text-rose">Airbnb</em> Services
            </p>
            <a
              href={site.airbnb.massage}
              target="_blank"
              rel="noopener"
              className="airbnb-card"
            >
              <span className="trust-icon">
                <Heart aria-hidden="true" className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-bold text-ink">
                  Massage with Melissa
                </span>
                <span className="block text-[14.5px] text-body">
                  Book through your Airbnb account
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 text-rose" />
            </a>
            <a
              href={site.airbnb.wraps}
              target="_blank"
              rel="noopener"
              className="airbnb-card"
            >
              <span className="trust-icon">
                <Leaf aria-hidden="true" className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-bold text-ink">
                  Aloe body wraps
                </span>
                <span className="block text-[14.5px] text-body">
                  Book through your Airbnb account
                </span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 text-rose" />
            </a>
          </div>
        </div>
      </section>

      {/* Gifts + celebrations */}
      <section
        id="gifts"
        aria-labelledby="gifts-title"
        className="section bg-blush/60"
      >
        <div className="wrap">
          <div className="reveal grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">Gifts &amp; celebrations</p>
              <h2 id="gifts-title" className="heading h2 mt-5 text-ink">
                Give the gift of <em>a deep breath</em>
              </h2>
            </div>
            <p className="lede">
              Gift cards, spa parties and garden ceremonies, all bookable with a
              single text.
            </p>
          </div>

          <div className="swipe mt-8 gap-5 lg:mt-10 lg:grid lg:grid-cols-3">
            <a
              href={site.giftCard}
              target="_blank"
              rel="noopener"
              className="gift-card gift-hero reveal"
            >
              <Image
                src={images.heart}
                alt=""
                sizes="200px"
                className="absolute left-1/2 top-12 z-[1] w-[46%] max-w-[200px] -translate-x-1/2 rounded-full bg-white p-3"
              />
              <Gift aria-hidden="true" className="size-7 text-petal" />
              <span className="mt-3 block font-display text-[30px] leading-tight">
                Spa gift cards
              </span>
              <span className="mt-2 block text-[15.5px] text-white/75">
                From $50 to $550, delivered online.
              </span>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-petal">
                Buy a gift card{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </a>
            <a
              href={sms("Hi Melissa, I'd like to plan a Spartie.")}
              className="gift-card reveal"
            >
              <Image
                src={images.spartieSound}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              <Users aria-hidden="true" className="size-7 text-petal" />
              <span className="mt-3 block font-display text-[30px] leading-tight">
                Sparties
              </span>
              <span className="mt-2 block text-[15.5px] text-white/75">
                Sauna, sound bath, bodywork and the fire pit for your group.
                From $100.
              </span>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-petal">
                Text to plan yours{" "}
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </a>
            <a
              href={sms(
                "Hi Melissa, I'd like to talk about a wedding ceremony.",
              )}
              className="gift-card reveal"
            >
              <Image
                src={images.wedding}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              <Heart aria-hidden="true" className="size-7 text-petal" />
              <span className="mt-3 block font-display text-[30px] leading-tight">
                Garden ceremonies
              </span>
              <span className="mt-2 block text-[15.5px] text-white/75">
                Custom ceremonies and handfastings with Melissa as your
                officiant. $555.
              </span>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-petal">
                Text to meet Melissa{" "}
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow">Good to know</p>
            <h2 id="faq-title" className="heading h2 mt-5 text-ink">
              Questions before your <em>first visit</em>
            </h2>
            <ul className="mt-8 space-y-3 text-[15.5px] text-body">
              <li className="flex gap-3">
                <Dog
                  aria-hidden="true"
                  className="mt-0.5 size-5 flex-none text-rose"
                />{" "}
                Dog friendly, with a water bowl waiting
              </li>
              <li className="flex gap-3">
                <Leaf
                  aria-hidden="true"
                  className="mt-0.5 size-5 flex-none text-rose"
                />{" "}
                Garden, patio and fire pit for after your session
              </li>
              <li className="flex gap-3">
                <Gift
                  aria-hidden="true"
                  className="mt-0.5 size-5 flex-none text-rose"
                />{" "}
                Prepay any treatment online and book later
              </li>
            </ul>
          </div>
          <div className="reveal">
            {faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary>
                  {f.q}
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Visit + booking */}
      <section
        id="visit"
        aria-labelledby="visit-title"
        className="section bg-cream"
      >
        <div className="wrap">
          <div className="reveal max-w-[760px]">
            <p className="eyebrow">Visit Spa Santangelo</p>
            <h2 id="visit-title" className="heading h2 mt-5 text-ink">
              Find us in <em>Felton</em>, by appointment
            </h2>
          </div>
          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="contact-card reveal order-2 lg:order-none">
              <ul className="space-y-4">
                <li>
                  <a
                    href={site.google}
                    target="_blank"
                    rel="noopener"
                    className="contact-line"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 size-5 flex-none text-rose"
                    />
                    <span>
                      <span className="font-semibold text-ink">
                        {fullAddress}
                      </span>
                      <span className="block text-[14.5px] text-body">
                        San Lorenzo Valley, minutes from Santa Cruz
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={sms()} className="contact-line">
                    <MessageCircleHeart
                      aria-hidden="true"
                      className="mt-0.5 size-5 flex-none text-rose"
                    />
                    <span>
                      <span className="font-semibold text-ink">
                        Text {site.phone.display}
                      </span>
                      <span className="block text-[14.5px] text-body">
                        The fastest way to book
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="contact-line">
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 size-5 flex-none text-rose"
                    />
                    <span className="font-semibold break-all text-ink">
                      {site.email}
                    </span>
                  </a>
                </li>
              </ul>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-mute">
                  Appointment hours
                </p>
                <p className="mt-2 text-[15.5px] font-semibold leading-snug text-ink">
                  {hoursSummary}
                </p>
                <OpenStatus className="mt-3" />
              </div>

              <div className="map mt-5">
                <iframe
                  src={mapSrc}
                  title="Map to Spa Santangelo in Felton, CA"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={site.directions}
                target="_blank"
                rel="noopener"
                className="btn btn-outline mt-4 w-full"
              >
                <Navigation aria-hidden="true" className="size-5" /> Get
                directions
              </a>
            </div>
            <div
              id="book"
              className="reveal order-1 scroll-mt-32 lg:order-none"
            >
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
