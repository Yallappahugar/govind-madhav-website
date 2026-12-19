import {
  Header,
  Nav,
  NavLink,
  Hero,
  Section,
  Card,
  BtnPrimary,
  BtnSecondary,
  ContactForm,
  LegalInfo,
} from "@/components";

interface ImageSource {
  src: string;
  alt: string;
  credit: string;
}

const cowImages: ImageSource[] = [
  { src: "https://dakshinvrindavan.org/assets/img/herd.jpg", alt: "Group of cows grazing in a sanctuary", credit: "Dakshin Vrindavan Trust" },
  { src: "https://dakshinvrindavan.org/assets/img/cow-feed.jpg", alt: "Person feeding a cow fodder", credit: "Dakshin Vrindavan Trust" },
  { src: "/images/cows-grazing.jpg", alt: "Cows and buffaloes grazing in green paddy fields under a cloudy sky", credit: "Samir8609 / Wikimedia Commons (CC0)" },
  { src: "/images/gaushala-shelter.jpg", alt: "Cows eating from a feeding trough inside a large covered cow shelter", credit: "25 Cents FC / Wikimedia Commons (CC BY 4.0)" },
  { src: "/images/gaushala-first.jpg", alt: "Painted entrance gate of a gaushala with a mural of the sacred cow", credit: "Harshdaank / Wikimedia Commons (public domain)" },
];

const elderlyImages: ImageSource[] = [
  { src: "https://oldhome.jacobjaved.org/wp-content/uploads/2024/06/Jacob-Javed-Old-age-Home-1.jpg", alt: "Elderly residents sitting together", credit: "Jacob Javed Welfare Foundation" },
  { src: "https://bababhaskarpawarvrudhashram.org/uploads/images/2026/11/entrance-signboard-ac37160935.webp", alt: "Entrance of an old age ashram", credit: "Baba Bhaskar Pawar Vrudhashram Trust" },
  { src: "/images/elder-woman-1.jpg", alt: "Three elderly women in white shawls sitting together indoors", credit: "পাপৰি বৰা / Wikimedia Commons (CC BY-SA 4.0)" },
  { src: "/images/elder-woman-2.jpg", alt: "Three elderly women smiling and resting against a brick wall", credit: "পাপৰি বৰা / Wikimedia Commons (CC BY-SA 4.0)" },
  { src: "/images/elder-woman-3.jpg", alt: "Portrait of an elderly woman in a headscarf and shawl leaning on a wall", credit: "Adam Jones / Wikimedia Commons (CC BY-SA 2.0)" },
];

function Gallery({ images }: { images: ImageSource[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {images.map((img) => (
        <figure key={img.src}>
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-48 object-cover rounded-lg"
            loading="lazy"
          />
          <figcaption className="mt-1 text-sm text-green-600">
            Photo: {img.credit}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <Header />

      <Hero />

      <Section id="about">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-green-900 mb-6 border-b border-green-200 pb-4">
            About the Foundation
          </h2>
          <p className="text-lg text-green-700 mb-6 leading-relaxed">
            GOVIND MADHAV SEWA FOUNDATION is a nonprofit organization dedicated to
            serving two of the most vulnerable sections of our society: cows in need
            and elderly people requiring care and support. Registered as a Private
            Company limited by Guarantee under the Companies Act, 2013 (CIN: U88900MP2026NPL088556),
            the foundation operates with transparency and trust as its core principles.
          </p>
          <p className="text-lg text-green-700 leading-relaxed">
            Our mission is grounded in the values of seva (selfless service) and
            compassion. We believe that every living being deserves dignity, care,
            and a safe place to call home. Through the generous support of donors
            and volunteers, we are able to provide essential services to those who
            depend on us most.
          </p>
        </div>
      </Section>

      <Section id="cow-protection" className="bg-green-50">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-green-900 mb-6 border-b border-green-200 pb-4">
            Cow Protection and Care
          </h2>
          <p className="text-lg text-green-700 mb-6 leading-relaxed">
            Our cow protection programme provides a safe sanctuary for cows who have
            been abandoned, injured, or are otherwise in need of care. We offer:
          </p>
          <ul className="list-disc list-inside text-green-700 mb-6 space-y-2">
            <li>
              <strong>Nutritious food and fodder:</strong> Daily provision of fresh
              grass, hay, and grain to ensure every cow receives a balanced diet.
            </li>
            <li>
              <strong>Shelter:</strong> Clean, ventilated sheds that protect cows from
              extreme weather conditions, including heat, cold, and rain.
            </li>
            <li>
              <strong>Veterinary care:</strong> Regular health check-ups, emergency
              treatment, and ongoing medical support for injured or sick cows. Our
              veterinary team provides wound care, disease prevention, and treatment
              for age-related conditions.
            </li>
            <li>
              <strong>Rescue operations:</strong> Our rescue team responds to calls
              about abandoned or injured cows on streets and highways, providing
              safe transport to our sanctuary.
            </li>
          </ul>
          <Gallery images={cowImages} />
        </div>
      </Section>

      <Section id="elderly-support" className="bg-white">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-green-900 mb-6 border-b border-green-200 pb-4">
            Support for Elderly People
          </h2>
          <p className="text-lg text-green-700 mb-6 leading-relaxed">
            Our old-age support programme provides dignified care for elderly individuals
            who are alone, abandoned, or without family support. We offer:
          </p>
          <ul className="list-disc list-inside text-green-700 mb-6 space-y-2">
            <li>
              <strong>Food and nutrition:</strong> Daily meals tailored to dietary
              requirements, ensuring proper nutrition for health and well-being.
            </li>
            <li>
              <strong>Shelter:</strong> Safe, clean living spaces with proper bedding
              and protection from the elements.
            </li>
            <li>
              <strong>Medical support:</strong> Regular health check-ups, medication
              management, and access to emergency medical care.
            </li>
            <li>
              <strong>Well-being facilities:</strong> Recreational activities, social
              events, and spiritual programs that promote mental and emotional health.
            </li>
          </ul>
          <Gallery images={elderlyImages} />
        </div>
      </Section>

      <Section id="donate" className="bg-green-50">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-green-900 mb-6 border-b border-green-200 pb-4">
            Donate Now
          </h2>
          <p className="text-lg text-green-700 mb-8 leading-relaxed">
            Support our mission with a generous donation. Your contribution directly
            funds food, shelter, and veterinary care for cows and elderly people in
            our programmes.
          </p>
          <BtnPrimary
            href="#contact"
            className="mt-4"
          >
            Donate Now →
          </BtnPrimary>
          <p className="mt-6 text-sm text-green-600">
            Every contribution, big or small, makes a difference. <a
              href="#contact"
              className="underline underline-offset-2"
            >
            Contact us</a> to learn more about how you can get involved beyond
            monetary support.
          </p>
        </div>
      </Section>

      <Section id="transparency" className="bg-white">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-green-900 mb-6 border-b border-green-200 pb-4">
            Transparency and Legal Registration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-medium text-green-900 mb-3">Legal Status</h3>
              <ul className="list-disc list-inside text-green-700 space-y-1">
                <li>
                  Registered as a Private Company limited by Guarantee under the
                  Companies Act, 2013
                </li>
                <li>
                  Corporate Identification Number (CIN): U88900MP2026NPL088556
                </li>
                <li>
                  Registered with ROC Gwalior
                </li>
                <li>
                  Headquarters: Sehore, Madhya Pradesh, Pin Code 466114
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium text-green-900 mb-3">
                Our Commitment
              </h3>
              <ul className="list-disc list-inside text-green-700 space-y-1">
                <li>
                  Transparent financial reporting and regular updates for donors
                </li>
                <li>
                  Verified utilisation of funds for cow protection and elderly
                  care programmes
                </li>
                <li>
                  Commitment to accountability and community trust
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" className="bg-green-50">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-green-900 mb-6 border-b border-green-200 pb-4">
            Contact Us
          </h2>
          <ContactForm />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="text-xl font-medium text-green-900 mb-3">
                Foundation Details
              </h3>
              <p className="text-green-700 mb-3">
                <strong>Address:</strong> Sehore, Madhya Pradesh, Pin Code 466114
              </p>
              <p className="text-green-700 mb-3">
                <strong>ROC:</strong> ROC Gwalior
              </p>
              <p className="text-green-700 mb-3">
                <strong>CIN:</strong> U88900MP2026NPL088556
              </p>
              <p className="text-green-700">
                <strong>Email:</strong> info@govindmadhavsewa.org
              </p>
              <p className="text-green-700">
                <strong>Phone:</strong> +91-XXX-XXXXXX (to be verified)
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium text-green-900 mb-3">
                Quick Links
              </h3>
              <nav>
                <ul className="list-disc list-inside text-green-700 space-y-2">
                  <li>
                    <a href="#about" className="underline underline-offset-2">
                      About the Foundation
                    </a>
                  </li>
                  <li>
                    <a href="#cow-protection" className="underline underline-offset-2">
                      Cow Protection and Care
                    </a>
                  </li>
                  <li>
                    <a href="#elderly-support" className="underline underline-offset-2">
                      Support for Elderly People
                    </a>
                  </li>
                  <li>
                    <a href="#donate" className="underline underline-offset-2">
                      Donate Now
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="underline underline-offset-2">
                      Contact Us
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
