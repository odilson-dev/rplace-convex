import Link from "next/link";
import { PixelHero } from "./_landing/pixel-hero";

export default function Home() {
  return (
    <div className="landing min-h-dvh overflow-y-auto">
      {/* ── Hero: one composition ── */}
      <section className="landing-hero relative flex min-h-dvh flex-col justify-end overflow-hidden px-6 pb-16 pt-10 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <div className="landing-hero-wash absolute inset-0" aria-hidden />
        <div className="absolute inset-0 opacity-[0.55] sm:opacity-70">
          <PixelHero />
        </div>
        <div
          className="landing-hero-fade absolute inset-x-0 bottom-0 h-[55%] sm:h-[50%]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-3xl">
          <p className="landing-brand landing-reveal">Place</p>
          <h1 className="landing-headline landing-reveal landing-reveal-delay-1 mt-3 max-w-xl text-balance">
            Paint a shared canvas with friends, live.
          </h1>
          <p className="landing-lede landing-reveal landing-reveal-delay-2 mt-4 max-w-md text-pretty">
            Drop a pixel, watch others reply, and grow something together in
            real time — no install, just show up.
          </p>
          <div className="landing-reveal landing-reveal-delay-3 mt-8 flex flex-wrap items-center gap-4">
            <Link href="/canvas" className="landing-cta">
              Enter the canvas
            </Link>
            <a href="#how" className="landing-cta-ghost">
              How it works
            </a>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section
        id="how"
        className="landing-section mx-auto max-w-3xl px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <h2 className="landing-section-title text-balance">
          Three steps. Zero friction.
        </h2>
        <p className="landing-section-lede mt-3 max-w-lg text-pretty">
          Open the canvas, pick a color, and leave your mark. Everyone else sees
          it the moment you do.
        </p>

        <ol className="landing-steps mt-12 space-y-10">
          <li className="landing-step">
            <span className="landing-step-num" aria-hidden>
              01
            </span>
            <div>
              <h3 className="landing-step-title">Join the live board</h3>
              <p className="landing-step-body mt-1.5">
                One shared grid, synced instantly with Convex so every stroke
                lands for everyone at once.
              </p>
            </div>
          </li>
          <li className="landing-step">
            <span className="landing-step-num" aria-hidden>
              02
            </span>
            <div>
              <h3 className="landing-step-title">Pick a color, place a pixel</h3>
              <p className="landing-step-body mt-1.5">
                Zoom, pan, and paint. Tools stay out of the way so you can
                focus on the picture.
              </p>
            </div>
          </li>
          <li className="landing-step">
            <span className="landing-step-num" aria-hidden>
              03
            </span>
            <div>
              <h3 className="landing-step-title">Watch it grow</h3>
              <p className="landing-step-body mt-1.5">
                Tiny contributions stack into murals, doodles, and happy
                accidents — the canvas never sits still.
              </p>
            </div>
          </li>
        </ol>

        <div className="mt-14">
          <Link href="/canvas" className="landing-cta">
            Start painting
          </Link>
        </div>
      </section>

      <footer className="landing-footer border-t border-[var(--landing-border)] px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3">
          <p className="landing-footer-brand">Place</p>
          <p className="landing-footer-meta">
            Real-time canvas · powered by Convex
          </p>
        </div>
      </footer>
    </div>
  );
}
