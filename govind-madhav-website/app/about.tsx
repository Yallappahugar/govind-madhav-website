import { Header, Nav, NavLink, Footer, LegalInfo } from "@/components";

export default function AboutPage() {
  return (
    <main>
      <Header />

      <nav>
        <ul className "flex gap-8 text-green-700">
          <li>
            <NavLink href="/" className "hover:text-green-900 transition-colors">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink href="/about" className "font-medium">
              About
            </NavLink>
          </li>
        </ul>
      </nav>

      <section className="section-padding">
        <div className "container-max">
          <h1 className "text-4xl font-bold text-green-900 mb-6">
            About GOVIND MADHAV SEWA FOUNDATION
          </h1>

          <p className "text-lg text-green-700 mb-8 leading-relaxed">
            GOVIND MADHAV SEWA FOUNDATION is a nonprofit organization registered as a
            Private Company limited by Guarantee under the Companies Act, 2013. We are
            committed to two core missions that serve the most vulnerable members of our
            community.
          </p>

          <div className "grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className "text-2xl font-bold text-green-900 mb-4">
                Our Mission
              </h2>
              <ul className "list-disc list-inside text-green-700 space-y-2">
                <li>
                  Protecting cows by providing food, shelter, and veterinary care,
                  including treatment for injured cows
                </li>
                <li>
                  Supporting elderly people in need by providing food, shelter, and
                  facilities that promote their well-being
                </li>
              </ul>
            </div>
            <div>
              <h2 className "text-2xl font-bold text-green-900 mb-4">
                Our Values
              </h2>
              <ul className "list-disc list-inside text-green-700 space-y-2">
                <li>
                  Compassion for all living beings
                </li>
                <li>
                  Transparency in all our operations
                </li>
                <li>
                  Accountability to our donors and beneficiaries
                </li>
                <li>
                  Dignity in serving every individual
                </li>
              </ul>
            </div>
          </div>

          <LegalInfo />

          <p className "mt-8 text-lg text-green-600">
            If you would like to support our mission, please visit our <a
              href="/donate"
              className "underline underline-offset-2 hover:text-green-900 transition-colors"
            >
              Donate page
            </a> or contact us directly.
          </p>
        </div>
      </section>
    </main>
  );
}