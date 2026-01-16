const MobileMenu = ({
  closeMenu,
  cartCount,
  onCartClick,
  onFeedbackClick,
  setCurrentPage,
}) => {
  return (
    <div className="lg:hidden bg-green-700 px-4 py-4 space-y-3">
      
      <button
        onClick={() => {
          setCurrentPage("home");
          closeMenu();
        }}
        className="block w-full text-left hover:text-green-200"
      >
        Home
      </button>

      <button
        onClick={() => {
          setCurrentPage("about");
          closeMenu();
        }}
        className="block w-full text-left hover:text-green-200"
      >
        About
      </button>

      <button
        onClick={() => {
          onFeedbackClick();
          closeMenu();
        }}
        className="block w-full text-left hover:text-green-200"
      >
        Feedback
      </button>

      <button
        onClick={() => {
          onCartClick();
          closeMenu();
        }}
        className="block w-full text-left hover:text-green-200"
      >
        Cart ({cartCount})
      </button>
    </div>
  );
};

export default MobileMenu;
