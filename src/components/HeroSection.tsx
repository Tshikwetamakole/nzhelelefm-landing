import { ArrowDown, ArrowRight, Radio } from 'lucide-react';
import { station } from '../data/station';
import { ButtonLink } from './ButtonLink';

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-forest text-white">
      <div className="hero-glow" aria-hidden="true" />
      <div className="section-shell relative grid min-h-[610px] items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85">
            <span className="h-2 w-2 rounded-full bg-leaf-bright" />
            Community radio · {station.frequency}
          </p>
          <h1 className="mt-7 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            A community voice,
            <span className="mt-2 block text-leaf-bright">close to the heart.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
            A trusted community broadcasting platform for information, education, entertainment and local voices in the Nzhelele Valley and surrounding communities.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#listen" aria-label="Listen live to Nzhelele FM 103.0 Community Radio">
              Listen live
              <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#programmes" variant="secondary">
              Explore programmes
              <ArrowDown size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm font-medium text-white/55">{station.tagline}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-5 rounded-[2.5rem] border border-white/10" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white p-3 shadow-2xl shadow-black/30 sm:p-4">
            <img
              src={station.heroImagePath}
              alt="Nzhelele FM studio with its broadcast console and headphones"
              width="1366"
              height="768"
              fetchPriority="high"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-forest-soft px-5 py-4 shadow-xl sm:flex">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-bright text-forest">
              <Radio size={23} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs text-white/60">Tune in</span>
              <span className="block font-display font-bold">{station.frequency}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
