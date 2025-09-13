import { Outlet } from "react-router-dom";
import { Navbar, Footer } from "../components";

// Layout component to wrap around pages with Navbar and Footer ⚠️no need to tamper with this file except for styling
function Layout() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="relative">
        {/* hero background for home only handled inside Home page; keep space for absolute nav */}
        <Navbar />
      </div>

      <main className="pt-32 max-w-6xl mx-auto px-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
