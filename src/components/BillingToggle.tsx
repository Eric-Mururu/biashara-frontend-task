import type { Billing } from '../data/pricing'

interface BillingToggleProps {
  value: Billing
  onChange: (value: Billing) => void
}

const options: { value: Billing; label: string }[] = [
  { value: 'one-off', label: 'One-off' },
  { value: 'monthly', label: 'Monthly' },
]

export default function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <div
      role="group"
      aria-label="Billing type"
      className="inline-flex rounded-full border border-line bg-white p-1"
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={`rounded-full px-5 py-2 text-base font-semibold transition-colors ${
              active ? 'bg-navy text-white' : 'text-muted hover:text-navy'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}