import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";

const Header = ({
  cartCount,
  onCartClick,
  onFeedbackClick,
  currentPage,
  setCurrentPage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-green-600 text-white sticky top-0 z-50 shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-7 h-7" />
          <h1 className="text-xl font-bold">FreshMart</h1>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-6">
          <button
            onClick={() => setCurrentPage("home")}
            className={`hover:text-green-200 ${
              currentPage === "home" && "font-bold border-b-2"
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setCurrentPage("about")}
            className={`hover:text-green-200 ${
              currentPage === "about" && "font-bold border-b-2"
            }`}
          >
            About
          </button>

          <button onClick={onFeedbackClick} className="hover:text-green-200">
            Feedback
          </button>

          <button
            onClick={onCartClick}
            className="flex items-center gap-2 bg-green-700 px-4 py-2 rounded-lg hover:bg-green-800"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cartCount})
          </button>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <MobileMenu
          closeMenu={() => setMobileMenuOpen(false)}
          cartCount={cartCount}
          onCartClick={onCartClick}
          onFeedbackClick={onFeedbackClick}
          setCurrentPage={setCurrentPage}
        />
      )}
    </header>
  );
};

export default Header;
