import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-lg font-bold text-brand-700">
            <span className="text-xl">🛍️</span>
            <span>Tech Experts</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-gray-600">
            <Link href="/products" className="hover:text-brand-600 transition-colors">
              Products
            </Link>
            <Link href="/categories" className="hover:text-brand-600 transition-colors">
              Categories
            </Link>
            <Link href="/reviews" className="hover:text-brand-600 transition-colors">
              Reviews
            </Link>
          </nav>
        </div>
        <p className="mt-6 text-center text-xs text-gray-400">
          © {year} Tech Experts. All rights reserved.
        </p>
      </div>
    </footer>
  )
}