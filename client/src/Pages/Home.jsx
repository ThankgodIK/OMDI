import { CTA } from "../components";
import { StoriesSection } from "../components";

export function Home() {
  return (
    <section className="relative">
      <div
        className="relative h-[60vh] bg-cover bg-center rounded-lg overflow-hidden"
        style={{
          backgroundImage: "url('/images/african_child.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/45 " />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            One Meal. A Child. A Future.
          </h1>
          <p className="mt-4 max-w-2xl">
            We provide one nutritious meal a day to children in underserved
            communities to improve health and learning.
          </p>
          <div className="mt-6 flex gap-4">
            <CTA to="/programs">Our Programs</CTA>
            <CTA to="/donate">Donate Now</CTA>
          </div>
        </div>
      </div>

      <section className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow">
          <h3 className="font-semibold">Our Impact</h3>
          <p className="mt-2 text-sm text-gray-600">
            Feeding 500 children daily in our first-year pilot with measurable
            improvements in attendance and health.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <h3 className="font-semibold">Volunteer</h3>
          <p className="mt-2 text-sm text-gray-600">
            Join our community volunteers to help prepare and distribute meals
            locally.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <h3 className="font-semibold">Partner With Us</h3>
          <p className="mt-2 text-sm text-gray-600">
            We work with local farmers and organizations to build sustainable
            food supply chains.
          </p>
        </div>
      </section>
      <StoriesSection />
    </section>
  );
}
