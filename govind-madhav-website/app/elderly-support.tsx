import { Header, Nav, NavLink, Footer } from "@/components";

export default function ElderlySupportPage() {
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
            <NavLink href="/elderly-support" className "font-medium">
              Elderly Support
            </NavLink>
          </li>
        </ul>
      </nav>

      <section id="elderly-support" className "section-padding bg-white">
        <div className "container-max">
          <h1 className "text-4xl font-bold text-green-900 mb-6">
            Support for Elderly People
          </h1>

          <p className "text-lg text-green-700 mb-8 leading-relaxed">
            Our old-age support programme provides dignified care for elderly individuals
            who are alone, abandoned, or without family support. We believe that every
            senior citizen deserves to live with respect, comfort, and care.
          </p>

          <div className "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Food & Nutrition</h3>
                <p className "text-green-600">
                  Daily meals tailored to dietary requirements, ensuring proper nutrition
                  for health and well-being.
                </p>
              </div>
            </div>
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Dignified Shelter</h3>
                <p className "text-green-600">
                  Safe, clean living spaces with proper bedding and protection from the
                  elements.
                </p>
              </div>
            </div>
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Medical Support</h3>
                <p className "text-green-600">
                  Regular health check-ups, medication management, and access to emergency
                  medical care.
                </p>
              </div>
            </div>
          </div>

          <div className "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Well-being Facilities</h3>
                <p className "text-green-600">
                  Recreational activities, social events, and spiritual programs that
                  promote mental and emotional health.
                </p>
              </div>
            </div>
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Social Connection</h3>
                <p className "text-green-600">
                  Opportunities for elderly individuals to connect with others, combat
                  isolation, and build meaningful relationships.
                </p>
              </div>
            </div>
          </div>

          <p className "mt-8 text-lg text-green-600">
            Your generosity makes a difference in the lives of vulnerable seniors.
            <a href="/donate" className "underline underline-offset-2 hover:text-green-900 transition-colors">
              Donate now</a> to support our elderly care programme.
          </p>
        </div>
      </section>
    </main>
  );
}