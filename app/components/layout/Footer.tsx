// cafesaas/app/components/layout/Footer.tsx

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  // Footer navigation links
  const productLinks = [
    { href: '/menu/demo', label: 'Demo Menu' },
    { href: '/admin', label: 'Admin Dashboard' },
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
  ]

  const companyLinks = [
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
    { href: 'mailto:support@cafeos.com', label: 'Support' },
  ]

  const legalLinks = [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookies', label: 'Cookie Policy' },
  ]

  // Social media links (placeholder - update when you have accounts)
  const socialLinks = [
    { href: 'https://twitter.com/cafeos', label: 'Twitter', icon: '🐦' },
    { href: 'https://linkedin.com/company/cafeos', label: 'LinkedIn', icon: '💼' },
    { href: 'https://instagram.com/cafeos', label: 'Instagram', icon: '📸' },
  ]

  return (
    <footer className="bg-amber-900 text-white mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <svg className="text-amber-400" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 21h18v-2H2v2zm2-10h2v5H4v-5zm6 0h2v5h-2v-5zm6 0h2v5h-2v-5zM12 2l-5 5h10l-5-5z"/>
              </svg>
              <span className="text-2xl font-bold text-amber-400">
                Cafe<span className="text-white">OS</span>
              </span>
            </Link>
            <p className="text-amber-200 text-sm mb-4 max-w-xs">
              The modern POS platform for cafés. Built by café owners, for café owners.
            </p>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <label htmlFor="newsletter" className="block text-sm font-medium mb-2 text-amber-100">
                Subscribe to our newsletter
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  id="newsletter"
                  placeholder="your@email.com"
                  className="bg-amber-800 text-white px-3 py-2 rounded-md text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-amber-400 border border-amber-700"
                />
                <button className="bg-amber-400 text-amber-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-amber-300 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Product</h3>
            <ul className="space-y-2">
              {productLinks.map(link => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-amber-200 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map(link => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-amber-200 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-amber-400">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map(link => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-amber-200 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-8 pt-8 border-t border-amber-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-4">
            {socialLinks.map(social => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-amber-400 transition-colors text-xl hover:scale-110 transform"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
          
          {/* Made with love badge */}
          <div className="flex items-center gap-2 text-amber-200 text-sm">
            <span>Made with</span>
            <span className="text-red-400">❤️</span>
            <span>for café owners</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-6 border-t border-amber-700 text-center text-amber-300 text-sm">
          <p>
            © {currentYear} CafeOS. All rights reserved. |
            <Link href="/privacy" className="ml-2 hover:text-amber-100">Privacy Policy</Link> |
            <Link href="/terms" className="ml-2 hover:text-amber-100">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}