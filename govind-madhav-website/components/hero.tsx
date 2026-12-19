import { BtnPrimary } from "./ui";

export function Hero() {
  return (
    <section className="relative min-h-[600px] bg-gradient-to-b from-green-100 to-white overflow-hidden">
      <div className="absolute inset-0 bg-green-600 opacity-10"></div>
      <div className="relative flex flex-col items-center justify-center py-12 px-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-green-900 mb-4 leading-tight">
            Serving Communities with Trust and Transparency
          </h1>
          <p className="text-xl text-green-600 mb-8 max-w-2xl">
            Dedicated to providing food, shelter, and veterinary care for cows in need,
            and dignified support for elderly people requiring care and assistance.
          </p>
          <BtnPrimary className="mt-6">
            Donate Now →
          </BtnPrimary>
        </div>
      </div>
    </section>
  );
}
