import mascots from '../assets/mascots.png'

const highlights = ['Mobile-friendly', 'M-PESA ready', 'Local support']

function CheckIcon() {
  return (
    <span
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lavender text-brand"
      aria-hidden="true"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  )
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-6 md:px-10 md:py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-8 lg:px-20 lg:py-24">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-[#C2570C]">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Smart Tech For Business
          </p>

           <h1
            id="hero-heading"
            className="mt-6 text-[clamp(28px,9vw,36px)] font-extrabold leading-[1.1] tracking-tight sm:text-4xl md:text-[44px] xl:text-[56px]"
          >
            Take your business <span className="text-brand">online</span>, the smart way.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
            Websites, web apps and mobile apps for Kenyan businesses, built fast, ready for
            M-PESA, and supported by a local team.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="rounded-btn bg-brand px-6 py-4 text-center font-semibold text-white transition-colors hover:bg-brand/90"
            >
              Start your project &rarr;
            </a>
            <a
              href="#pricing"
              className="rounded-btn border border-navy bg-white px-6 py-4 text-center font-semibold text-navy transition-colors hover:bg-lavender"
            >
              See our work
            </a>
          </div>

          <ul className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6 lg:justify-start">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 font-medium">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[380px] md:max-w-[440px] lg:max-w-[460px]">
          <div
            className="absolute bottom-0 left-1/2 aspect-square w-[88%] -translate-x-1/2 rounded-full bg-lavender"
            aria-hidden="true"
          />
          <img
            src={mascots}
            alt="Biashara Softwares fox mascots"
            className="absolute bottom-0 left-1/2 h-[95%] w-auto -translate-x-1/2 object-contain"
          />

          <div
            aria-hidden="true"
            className="absolute left-[-6%] top-[14%] hidden rounded-xl border border-line bg-white px-4 py-3 text-sm shadow-lg md:block"
          >
            <p className="flex items-center gap-2 font-semibold">
              <span className="size-2.5 rounded-full bg-accent" />
              Site launched
            </p>
            <p className="text-muted">Kawa House &middot; 2 min ago</p>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-[14%] right-[-6%] hidden rounded-xl border border-line bg-white px-4 py-3 text-sm shadow-lg md:block"
          >
            <p className="font-semibold">New order via M-PESA</p>
            <p className="text-muted">KES 2,450 &middot; Duka Fresh</p>
          </div>
        </div>
      </div>
    </section>
  )
}