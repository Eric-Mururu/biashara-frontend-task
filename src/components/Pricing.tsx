import { useState } from 'react'
import BillingToggle from './BillingToggle'
import PricingCard from './PricingCard'
import { plans } from '../data/pricing'
import type { Billing } from '../data/pricing'

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>('one-off')

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-lavender">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:px-10 lg:px-20 lg:py-24">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Pricing</p>
          <h2
            id="pricing-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl xl:text-5xl"
          >
            Simple pricing for every stage
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Pick a package that fits your business today. You can always grow into the next one.
          </p>

          <div className="mt-8 flex justify-center">
            <BillingToggle value={billing} onChange={setBilling} />
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {plans.map((plan) => (
            <div key={plan.id} className="md:last:col-span-2 lg:last:col-span-1">
              <PricingCard plan={plan} billing={billing} />
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Prices shown are sample data for this task only.
        </p>
      </div>
    </section>
  )
}