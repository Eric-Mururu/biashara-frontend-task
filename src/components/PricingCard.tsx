import { formatKES } from '../data/pricing'
import type { Billing, Plan } from '../data/pricing'

interface PricingCardProps {
  plan: Plan
  billing: Billing
}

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

export default function PricingCard({ plan, billing }: PricingCardProps) {
  const { id, name, description, price, quoteNote, features, cta, featured } = plan
  const isMonthly = billing === 'monthly'

  return (
    <article
      aria-labelledby={`plan-${id}`}
      className={`relative flex h-full flex-col rounded-card bg-white p-7 md:p-6 lg:p-8 ${
        featured
          ? 'border-2 border-brand shadow-xl shadow-brand/20'
          : 'border border-line'
      }`}
    >
      {featured && (
        <span className="absolute -top-4 left-7 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-white md:left-6 lg:left-8">
          Most popular
        </span>
      )}

      <h3 id={`plan-${id}`} className="text-xl font-bold">
        {name}
      </h3>
      <p className="mt-2 text-muted">{description}</p>

      {price ? (
        <>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-2">
            <span className="text-4xl font-extrabold tracking-tight">
              {formatKES(isMonthly ? price.monthly : price.oneOff)}
            </span>
            <span className="font-semibold text-muted">
              {isMonthly ? '/month' : 'one-off'}
            </span>
          </p>
          <p className="mt-1 text-sm text-muted">
            or{' '}
            {isMonthly
              ? `${formatKES(price.oneOff)} one-off`
              : `${formatKES(price.monthly)}/month`}
          </p>
        </>
      ) : (
        <>
          <p className="mt-8 text-4xl font-extrabold tracking-tight">Let&apos;s talk</p>
          <p className="mt-1 text-sm text-muted">{quoteNote}</p>
        </>
      )}

      <ul className="mt-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <CheckIcon />
            {feature}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`mt-8 rounded-btn px-6 py-3.5 text-center font-semibold transition-colors ${
          featured
            ? 'bg-brand text-white hover:bg-brand/90'
            : 'border border-navy bg-white text-navy hover:bg-lavender'
        }`}
      >
        {cta}
      </a>
    </article>
  )
}