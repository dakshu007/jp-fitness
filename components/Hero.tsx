import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { business, heroPhoto } from "@/lib/data";
import Slashed from "@/components/Slashed";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/**
 * Hero load sequence runs on pure CSS animations (see globals.css), so the H1
 * paints with the first frame and LCP never waits for hydration. Words stagger
 * 60ms apart via animation-delay; prefers-reduced-motion disables it all.
 */

const LINE_ONE = ["TRANSFORM", "YOUR", "BODY."];
const LINE_TWO = ["BUILD", "YOUR"];
const WORD_STAGGER = 0.06;
const H1_WORDS = LINE_ONE.length + LINE_TWO.length + 1;

const delay = (seconds: number) => ({ animationDelay: `${seconds.toFixed(2)}s` });

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-center">
      {/* The gym's own training floor as the hero backdrop */}
      <div className="absolute inset-0 overflow-hidden bg-surface">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* Layered overlays: darken the text side, fade into the page, warm red glow */}
      <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60"
        aria-hidden="true"
      />
      <div
        className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-brand/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-jp relative z-10 pb-24 pt-40 md:pt-48">
        <div className="max-w-3xl">
          <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm sm:px-4 sm:text-sm sm:tracking-[0.22em]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            Unisex gym &middot; Kalapatti, Coimbatore
          </p>

          <h1 className="display-heading hero-text-shadow mt-6 text-[clamp(2.5rem,7vw,5rem)] leading-[1.04] text-white">
            <span className="block">
              {LINE_ONE.map((w, i) => (
                <Fragment key={w}>
                  <span
                    className="animate-rise inline-block"
                    style={delay(0.05 + i * WORD_STAGGER)}
                  >
                    {w}
                  </span>{" "}
                </Fragment>
              ))}
            </span>
            <span className="block">
              {LINE_TWO.map((w, i) => (
                <Fragment key={w}>
                  <span
                    className="animate-rise inline-block"
                    style={delay(0.05 + (LINE_ONE.length + i) * WORD_STAGGER)}
                  >
                    {w}
                  </span>{" "}
                </Fragment>
              ))}
              <span
                className="animate-rise inline-block"
                style={delay(0.05 + (H1_WORDS - 1) * WORD_STAGGER)}
              >
                <Slashed>CONFIDENCE.</Slashed>
              </span>
            </span>
          </h1>

          <p
            className="animate-fade-up hero-text-shadow mt-7 max-w-xl text-base font-medium leading-[1.7] text-white/85 md:text-lg"
            style={delay(0.2)}
          >
            A unisex gym on Kalapatti Main Road with modern equipment, certified
            trainers and customised programs for weight loss and weight gain.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={delay(0.3)}>
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener"
              className="btn-brand shadow-[0_10px_30px_-8px_rgb(228_36_57/0.75)]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Start with a free visit
            </a>
            <Link
              href="/pricing"
              className="btn-outline group border-white/25 bg-white/10 backdrop-blur-sm hover:border-white/60 hover:bg-white/15"
            >
              View membership plans
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Trust strip: Google rating highlighted */}
          <div
            className="animate-fade-up mt-10 flex flex-col items-stretch sm:inline-flex sm:flex-row overflow-hidden rounded-xl border border-white/15 bg-ink/55 backdrop-blur-md"
            style={delay(0.4)}
          >
            <div className="flex items-center gap-3 px-5 py-3.5">
              <span className="display-heading text-4xl leading-none text-white">
                {business.rating.value}
              </span>
              <span>
                <span className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">
                  {business.rating.count} five-star reviews on Google
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3 border-t border-white/10 px-5 py-3.5 sm:border-l sm:border-t-0">
              <span className="display-heading text-4xl leading-none text-brand">6+</span>
              <span className="text-sm font-semibold leading-tight text-white">
                Certified
                <br />
                trainers
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
