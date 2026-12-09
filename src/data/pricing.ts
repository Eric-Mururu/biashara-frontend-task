export type Billing = 'one-off' | 'monthly'

export interface Plan {
  id: string
  name: string
  description: string
  price: { oneOff: number; monthly: number } | null
  quoteNote?: string
  features: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For small shops and freelancers getting online.',
    price: { oneOff: 25000, monthly: 2500 },
    features: [
      'One-page website',
      'Mobile-friendly design',
      'WhatsApp chat button',
      '1 month of support',
    ],
    cta: 'Choose Starter',
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For growing businesses that sell online.',
    price: { oneOff: 60000, monthly: 6000 },
    features: [
      'Up to 8 pages',
      'Edit content yourself (CMS)',
      'M-PESA payments',
      'Basic SEO setup',
      '3 months of support',
    ],
    cta: 'Choose Business',
    featured: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'For web apps, systems and integrations.',
    price: null,
    quoteNote: 'Quoted after a free consultation',
    features: [
      'Web or mobile app',
      'Integrations (M-PESA, ERP, APIs)',
      'Dedicated project lead',
      'Ongoing support plans',
    ],
    cta: 'Book a call',
  },
]

export const formatKES = (amount: number) =>
  `KES ${amount.toLocaleString('en-KE')}`