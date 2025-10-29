import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-apple-light border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">MacBook Air</h3>
            <p className="text-apple-gray text-sm">
              Experience the incredible MacBook Air powered by the M2 chip. Impossibly thin, incredibly powerful.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#products" className="text-apple-gray hover:text-apple-dark transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-apple-gray hover:text-apple-dark transition-colors">
                  Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Powered By</h3>
            <p className="text-apple-gray text-sm mb-2">
              Content managed with{' '}
              <a
                href="https://www.cosmicjs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-apple-dark hover:underline"
              >
                Cosmic
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-apple-gray">
          <p>&copy; {currentYear} MacBook Air Showcase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}