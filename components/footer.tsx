export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">About TechyMart</h3>
          <p className="text-sm leading-relaxed">
            TechyMart is a modern tech retail company offering premium-quality
            gadgets, accessories, and IT essentials. Our mission is to provide 
            smart solutions for everyday technology needs through innovation 
            and customer-focused service.
          </p>
        </div>

        {/* Mission and Vision */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Mission & Vision</h3>
          <p className="text-sm leading-relaxed mb-2">
            <strong>Mission:</strong> To make technology accessible, reliable, 
            and efficient for every Filipino consumer and business.
          </p>
          <p className="text-sm leading-relaxed">
            <strong>Vision:</strong> To become the leading tech marketplace in 
            the Philippines known for excellence, innovation, and trust.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Contact Us</h3>
          <p className="text-sm mb-1">📍 123 Urban poor Buagsong, Cordova, Cebu City, Philippines</p>
          <p className="text-sm mb-1">📞 +63 930 351 1241</p>
          <p className="text-sm mb-1">✉️ support@techymart.com</p>
          <p className="text-sm mt-4">
            Follow us:
            <span className="ml-2 hover:text-blue-400 cursor-pointer">Facebook</span> |
            <span className="ml-2 hover:text-blue-400 cursor-pointer">Instagram</span> |
            <span className="ml-2 hover:text-blue-400 cursor-pointer">LinkedIn</span>
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TechyMart. All rights reserved.
      </div>
    </footer>
  );
}
