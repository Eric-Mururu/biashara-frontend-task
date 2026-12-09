export interface NavLink {
  label: string
  href: string
  current?: boolean
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home', current: true },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]