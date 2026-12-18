export function Navigation() {
  return (
    <nav className="bg-white border-b border-green-200">
      <div className="container-max h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-bold">
          <span className="text-2xl text-green-900">GOVIND MADHAV</span>
          <span className="text-2xl text-green-700">SEWA</span>
        </a>
        <ul className "flex gap-6">
          <li>
            <a href="#about" className="text-green-700 hover:text-green-900 transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#cow-protection" className="text-green-700 hover:text-green-900 transition-colors">
              Cow Care
            </a>
          </li>
          <li>
            <a href="#elderly-support" className="text-green-700 hover:text-green-900 transition-colors">
              Elderly
            </a>
          </li>
          <li>
            <a href="#donate" className="text-green-700 hover:text-green-900 transition-colors">
              Donate
            </a>
          </li>
          <li>
            <a href="#contact" className="text-green-700 hover:text-green-900 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}