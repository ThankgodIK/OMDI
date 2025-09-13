import { Link } from "react-router-dom";

export function Programs() {
  const programs = [
    {
      id: 1,
      title: "Daily School Meal Program",
      desc: "Provide a healthy hot meal to enrolled children in partner schools every school day.",
    },
    {
      id: 2,
      title: "Community Food Support",
      desc: "Weekly food distribution for families with young children and lactating mothers.",
    },
    {
      id: 3,
      title: "School Gardens",
      desc: "Support schools to grow vegetables to supplement meals and teach children about nutrition.",
    },
  ];

  return (
    <section className="py-8">
      <h2 className="text-3xl font-bold mb-4">Programs & Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {programs.map((p) => (
          <article key={p.id} className="p-6 bg-white rounded-lg shadow">
            <h4 className="font-semibold">{p.title}</h4>
            <p className="mt-2 text-gray-600">{p.desc}</p>
            <Link
              to="/contact"
              className="mt-4 inline-block text-sm text-blue-600"
            >
              Partner with us
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
