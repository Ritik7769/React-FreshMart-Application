import { useState, useMemo } from "react";
import Header from "./components/Header";
import CartSidebar from "./components/CartSidebar";
import FeedbackModal from "./components/FeedbackModal";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";

import { products } from "./data/products";

const App = () => {
  /* =======================
     GLOBAL STATES
  ======================== */
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [currentPage, setCurrentPage] = useState("home");

  const [showCart, setShowCart] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const [notification, setNotification] = useState(null);

  /* =======================
     DERIVED DATA
  ======================== */
  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [searchQuery, selectedCategory]);

  /* =======================
     CART LOGIC
  ======================== */
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);

      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    setNotification(`${product.name} added to cart`);
    setTimeout(() => setNotification(null), 2500);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  /* =======================
     BILL CALCULATION
  ======================== */
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.08;
  const deliveryFee = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + tax + deliveryFee;

  /* =======================
     JSX
  ======================== */
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      {/* HEADER */}
      <Header
        cartCount={cart.length}
        onCartClick={() => setShowCart(true)}
        onFeedbackClick={() => setShowFeedback(true)}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* NOTIFICATION */}
      {notification && (
        <div className="fixed top-20 right-4 left-4 sm:left-auto sm:right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow animate-slide-in">
          {notification}
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {currentPage === "home" ? (
          <Home
            products={filteredProducts}
            categories={categories}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            addToCart={addToCart}
          />
        ) : (
          <About />
        )}
      </main>

      {/* CART SIDEBAR */}
      {showCart && (
        <CartSidebar
          cart={cart}
          onClose={() => setShowCart(false)}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          subtotal={subtotal}
          tax={tax}
          deliveryFee={deliveryFee}
          total={total}
        />
      )}

      {/* FEEDBACK MODAL */}
      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)} />
      )}

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default App;
