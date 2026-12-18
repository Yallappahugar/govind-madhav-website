import { Header, Nav, NavLink, Footer } from "@/components";

export default function CowProtectionPage() {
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
            <NavLink href="/cow-protection" className "font-medium">
              Cow Protection
            </NavLink>
          </li>
        </ul>
      </nav>

      <section id="cow-protection" className "section-padding bg-green-50">
        <div className "container-max">
          <h1 className "text-4xl font-bold text-green-900 mb-6">
            Cow Protection and Care
          </h1>

          <p className "text-lg text-green-700 mb-8 leading-relaxed">
            Our cow protection programme provides a safe sanctuary for cows who have
            been abandoned, injured, or are otherwise in need of care. We believe that
            every cow deserves to live with dignity and compassion.
          </p>

          <div className "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Food & Nutrition</h3>
                <p className "text-green-600">
                  Daily provision of fresh grass, hay, and nutritious fodder to ensure
                  every cow receives a balanced diet.
                </p>
              </div>
            </div>
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Shelter</h3>
                <p className "text-green-600">
                  Clean, ventilated sheds that protect cows from extreme weather
                  conditions, including heat, cold, and rain.
                </p>
              </div>
            </div>
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Veterinary Care</h3>
                <p className "text-green-600">
                  Regular health check-ups, emergency treatment, and ongoing medical
                  support for injured or sick cows.
                </p>
              </div>
            </div>
          </div>

          <div className "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Rescue Operations</h3>
                <p className "text-green-600">
                  Our rescue team responds to calls about abandoned or injured cows on
                  streets and highways, providing safe transport to our sanctuary.
                </p>
              </div>
            </div>
            <div>
              <div className "card">
                <h3 className "text-xl font-bold text-green-900 mb-3">Medical Treatment</h3>
                <p className "text-green-600">
                  Wound care, disease prevention, and treatment for age-related
                  conditions. Our veterinary team provides compassionate care for every
                  cow in our sanctuary.
                </p>
              </div>
            </div>
          </div>

          <p className "mt-8 text-lg text-green-600">
            Your support helps us continue this vital work. <a
              href="/donate"
              className "underline underline-offset-2 hover:text-green-900 transition-colors"
            >
              Donate now</a> to support our cow protection programme.
          </p>
        </div>
      </section>
    </main>
  );
}