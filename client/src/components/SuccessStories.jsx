import { useState } from "react";
import { Quote, X } from "lucide-react";

const stories = [
  {
    name: "Chiamaka, Age 9",
    story:
      "Before this program, I often went to school hungry. Now, I get a meal every day, and I can focus on my studies. I also have the strength to play with my friends after class.",
    short: "I often went to school hungry. Now, I get a meal every day...",
    image: "/images/child1.jpg",
  },
  {
    name: "Mrs. Ade, Parent",
    story:
      "This initiative has lifted a huge burden from families like mine. Knowing my child won’t go hungry gives me peace of mind, and I can use the little I have to cover other essentials.",
    short:
      "This initiative has lifted a huge burden from families like mine...",
    image: "/images/parent1.jpg",
  },
  {
    name: "Volunteer",
    story:
      "Serving with OMD Children Initiative has been life-changing. Seeing the smiles on the kids' faces makes it all worth it. I’ve also grown personally by connecting with families in the community.",
    short: "Serving with OMD Children Initiative has been life-changing...",
    image: "/images/volunteer1.jpg",
  },
];

function StoriesSection() {
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Stories of Impact
        </h2>
        <p className="text-gray-600 mb-12">
          Hear from the children, parents, and volunteers whose lives have been
          touched by the{" "}
          <span className="font-semibold">
            One Meal a Day Children Initiative
          </span>
          .
        </p>

        {/* Grid of stories */}
        <div className="grid gap-8 md:grid-cols-3">
          {stories.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedStory(item)}
              className="bg-white shadow-md rounded-2xl p-6 text-left relative cursor-pointer hover:shadow-lg transition"
            >
              <Quote className="text-yellow-400 absolute -top-4 -left-4 h-8 w-8" />
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-yellow-400"
                />
                <span className="font-semibold text-gray-900">{item.name}</span>
              </div>
              <p className="text-gray-700">{item.short}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for full story */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
              onClick={() => setSelectedStory(null)}
            >
              <X size={20} />
            </button>
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={selectedStory.image}
                alt={selectedStory.name}
                className="h-14 w-14 rounded-full object-cover border-2 border-yellow-400"
              />
              <span className="font-semibold text-lg text-gray-900">
                {selectedStory.name}
              </span>
            </div>
            <p className="text-gray-700">{selectedStory.story}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default StoriesSection;
