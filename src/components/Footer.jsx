const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div>
          <h3 className="font-bold mb-2">FreshMart</h3>
          <p className="text-sm text-gray-300">
            Fresh groceries delivered to your doorstep.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Quick Links</h3>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>Track Order</li>
            <li>FAQs</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Contact</h3>
          <p className="text-sm text-gray-300">📞 1-800-FRESH</p>
          <p className="text-sm text-gray-300">📧 support@freshmart.com</p>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center text-sm text-gray-400 py-4">
        © 2026 FreshMart Delivery. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
