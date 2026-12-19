import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white border-b border-green-200 sticky top-0 z-50">
      <div className="container-max h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-green-900">
            GOVIND MADHAV
          </span>
          <span className="text-2xl font-bold text-green-700">SEWA</span>
        </a>

        <nav>
          <ul className="flex gap-8">
            <li>
              <Link
                href="/"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#about"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="#cow-protection"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Cow Protection
              </Link>
            </li>
            <li>
              <Link
                href="#elderly-support"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Elderly Support
              </Link>
            </li>
            <li>
              <Link
                href="#donate"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Donate
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}