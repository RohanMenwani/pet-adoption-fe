import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-16 transition-theme">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
              🐾 PetAdopt
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Find your perfect pet and give them a loving home.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/" className="hover:text-primary-600">Home</a></li>
              <li><a href="/pets" className="hover:text-primary-600">Browse Pets</a></li>
              <li><a href="/" className="hover:text-primary-600">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="/" className="hover:text-primary-600">Contact Us</a></li>
              <li><a href="/" className="hover:text-primary-600">FAQ</a></li>
              <li><a href="/" className="hover:text-primary-600">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>Email: info@petadopt.com</li>
              <li>Phone: +1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 PetAdopt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;