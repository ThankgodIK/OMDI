import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="bg-gray-100 mt-12 py-8">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-bold">One Meal a Day Children Initiative</h4>
          <p className="text-sm text-gray-600 mt-2">
            Ensuring every child receives at least one nutritious meal daily.
          </p>
        </div>
        <div>
          <h5 className="font-semibold">Contact</h5>
          <p className="text-sm text-gray-600 mt-2">+234 814 373 8184</p>
          <p className="text-sm text-gray-600">info@omdci.org</p>
        </div>
        <div>
          <h5 className="font-semibold">Quick Links</h5>
          <ul className="text-sm text-gray-600 mt-2 space-y-1">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/programs">Programs</Link>
            </li>
            <li>
              <Link to="/donate">Donate</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 mt-6">
        © {new Date().getFullYear()} OMDCI — All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
