import { X, Mail, Facebook, Instagram, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="w-full z-50">
      <div className="bg-black/60 text-white text-sm px-6 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-2">
            <Phone size={14} />
            <a href="tel:+2348012345678">+234 814 373 8184</a>
          </span>
          <span className="flex items-center space-x-2">
            <Mail size={14} />
            <a href="mailto:info@omdci.org">info@omdci.org</a>
          </span>
        </div>

        <div className="hidden md:flex space-x-4 items-center">
          <a aria-label="facebook" href="#">
            <Facebook size={14} />
          </a>
          <a aria-label="instagram" href="#">
            <Instagram size={14} />
          </a>
          <a aria-label="x" href="#">
            <X size={14} />
          </a>
        </div>
      </div>

      <nav className="bg-gray-900">
        <div className="flex items-center justify-between px-8 py-4">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/OMDCI.PNG" alt="Feed a Child" className="h-10 w-auto" />
            <span className="text-xl font-bold text-white">
              OMD Children Initiative
            </span>
          </Link>

          <ul className="hidden md:flex space-x-8 text-white font-medium items-center">
            <li>
              <Link to="/" className="hover:text-yellow-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-400">
                About
              </Link>
            </li>
            <li>
              <Link to="/programs" className="hover:text-yellow-400">
                Programs
              </Link>
            </li>
            <li>
              <Link
                to="/donate"
                className="px-3 py-1 bg-yellow-400 text-gray-900 rounded-full font-semibold hover:bg-yellow-300"
              >
                Donate
              </Link>
            </li>
          </ul>

          <div className="md:hidden text-white text-2xl cursor-pointer">☰</div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
