import { NavLink } from "next/link";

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
          <ul className "flex gap-8">
            <li>
              <NavLink
                href="/"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                href="#about"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                href="#cow-protection"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Cow Protection
              </NavLink>
            </li>
            <li>
              <NavLink
                href="#elderly-support"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Elderly Support
              </NavLink>
            </li>
            <li>
              <NavLink
                href="#donate"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Donate
              </NavLink>
            </li>
            <li>
              <NavLink
                href="#contact"
                className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}