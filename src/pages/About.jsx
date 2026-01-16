const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-0">
      
      {/* HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-green-600 mb-6">
        About FreshMart Delivery
      </h1>

      {/* STORY */}
      <div className="bg-white rounded-lg shadow p-5 sm:p-8 mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold mb-3">
          Our Story
        </h2>
        <p className="text-gray-700 mb-3 text-sm sm:text-base">
          Founded in 2020, FreshMart Delivery is committed to delivering
          fresh and high-quality groceries directly to your doorstep.
        </p>
        <p className="text-gray-700 text-sm sm:text-base">
          Our mission is to save your time while supporting local farmers
          and promoting healthy living.
        </p>
      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        
        <div className="bg-white rounded-lg shadow p-5 text-center">
          <div className="text-4xl mb-2">🚚</div>
          <h3 className="font-semibold text-lg mb-1">Fast Delivery</h3>
          <p className="text-gray-600 text-sm">
            Same-day delivery on most orders
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-5 text-center">
          <div className="text-4xl mb-2">🥬</div>
          <h3 className="font-semibold text-lg mb-1">Fresh Products</h3>
          <p className="text-gray-600 text-sm">
            Quality-checked groceries everyday
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-5 text-center">
          <div className="text-4xl mb-2">💰</div>
          <h3 className="font-semibold text-lg mb-1">Best Prices</h3>
          <p className="text-gray-600 text-sm">
            Affordable pricing with great deals
          </p>
        </div>

      </div>

      {/* WHY CHOOSE US */}
      <div className="bg-white rounded-lg shadow p-5 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Why Choose Us?
        </h2>
        <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
          <li>✅ Wide range of groceries</li>
          <li>✅ Easy-to-use platform</li>
          <li>✅ Flexible delivery slots</li>
          <li>✅ Contactless delivery</li>
          <li>✅ 100% customer satisfaction</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
