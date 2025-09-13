import { Link } from "react-router-dom";

function CTA({ to = "#", children }) {
  return (
    <Link
      to={to}
      className="inline-block bg-white text-gray-900 px-4 py-2 rounded-full font-semibold shadow hover:shadow-md transition"
    >
      {children}
    </Link>
  );
}
export default CTA;
