export function About() {
  return (
    <section className="py-5 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-green-700">About Us</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            One Meal A Day for the Children Initiative (OMDCI) is a
            non-governmental, non-profit organization dedicated to ensuring that
            every child has access to at least one nutritious meal daily. By
            tackling hunger, we promote children’s growth, education, health,
            and dignity.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Vision</h3>
              <p className="text-gray-700 mt-2">
                A world where no child goes hungry, and every child has equal
                opportunity to thrive.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900">Mission</h3>
              <p className="text-gray-700 mt-2">
                To combat child hunger through sustainable food programs, school
                and community partnerships, and advocacy for policies that
                support child welfare and nutrition.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                Core Objectives
              </h3>
              <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                <li>
                  Provide one nutritious meal daily to vulnerable children.
                </li>
                <li>
                  Support children’s health, growth, and education by reducing
                  malnutrition.
                </li>
                <li>
                  Partner with schools, communities, donors, and organizations
                  to sustain meal programs.
                </li>
                <li>
                  Raise awareness about child hunger and mobilize resources to
                  address it.
                </li>
                <li>
                  Empower communities with food sustainability and self-reliance
                  initiatives.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="relative">
          <img
            src="/images/african-7855837.jpg"
            alt="Children sharing food"
            className="rounded-2xl shadow-lg object-cover w-full h-[500px]"
          />
          <div className="absolute -bottom-6 -right-6 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-lg">
            ❤️ Feeding Hope, One Child at a Time
          </div>
        </div>
      </div>
    </section>
  );
}
