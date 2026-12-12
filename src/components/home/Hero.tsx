import Waves from './Waves';
import { HeroSection, ProductStage } from './HeroStage';
import { Magnetic, Words } from '../motion';
import { ButtonLink } from '../ui/button';

export default function Hero() {
  return (
    <HeroSection className="themed relative flex overflow-hidden bg-ink pb-10 pt-28 text-white md:pt-36 lg:min-h-[min(100svh,58rem)] lg:items-center lg:pb-14 lg:pt-28 [@media(max-height:700px)]:pt-24">
      <div className="dark-only"><Waves /></div>
      <div aria-hidden className="light-only absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_20%,rgb(246_68_126/0.22),transparent_70%),radial-gradient(55%_55%_at_10%_85%,rgb(255_142_1/0.18),transparent_70%),radial-gradient(50%_60%_at_40%_0%,rgb(91_18_128/0.12),transparent_70%)]" />
      <div aria-hidden className="dark-only absolute inset-0 bg-[linear-gradient(to_bottom,#080131_0%,rgb(8_1_49/0.6)_45%,rgb(8_1_49/0.35)_70%,#080131_100%)]" />
      <div aria-hidden className="hero-grid absolute inset-0" />

      <div className="wrap relative grid items-center gap-10 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
        <div className="text-center lg:text-left">
          <p className="fade-in glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] [@media(max-height:700px)]:mb-4">
            <span className="size-2 shrink-0 animate-pulse rounded-full bg-ember" />Engineering Intelligent Digital Experiences
          </p>
          <h1 className="mx-auto max-w-3xl font-bold leading-[1.04] tracking-[-0.04em] text-[clamp(2.4rem,min(8vw,9vh),4.5rem)] lg:text-[clamp(2.6rem,min(4.2vw,9.5vh),4.5rem)]">
            <Words text="Building Intelligent Technology for a Smarter Tomorrow." gradientFrom={5} delay={100} />
          </h1>
          <p className="fade-in mx-auto mt-6 max-w-xl text-base text-white/75 [--d:700ms] sm:text-lg lg:mx-0 [@media(max-height:700px)]:mt-4">
            We transform ambitious business ideas into powerful digital solutions through AI, custom software engineering and intelligent automation.
          </p>
          <div className="fade-in mt-8 flex flex-wrap justify-center gap-3 [--d:850ms] lg:justify-start [@media(max-height:700px)]:mt-5">
            <Magnetic><ButtonLink href="/contact#enquiry" size="lg" arrow>Let’s Build Something Great</ButtonLink></Magnetic>
            <Magnetic><ButtonLink href="#services" variant="outline" size="lg" className="backdrop-blur">Explore Our Expertise</ButtonLink></Magnetic>
          </div>
        </div>

        <div className="fade-in [--d:500ms]">
          <ProductStage />
        </div>
      </div>
    </HeroSection>
  );
}
