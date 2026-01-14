import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              {/* TODO: Add your company/brand name */}
              Vedic Kidz
            </h3>
            <p className="text-gray-300 mb-4 max-w-md">
              {/* TODO: Add your company description */}
              Empowering children with ancient wisdom and modern learning through innovative educational experiences.
            </p>
            {/* TODO: Add social media links */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">
                Instagram
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {/* TODO: Add your navigation links */}
              <li><Link to="/" className="text-gray-300 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">About</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              {/* TODO: Add your contact information */}
              <li>Email: prajwalvedika@gmail.com</li>
              <li>Phone: +91-9886918246</li>
              <li>Address: 9th C Main,RPC Layout,Bengaluru Karnataka</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            {/* TODO: Add your copyright text */}
            © 2024 Vedic Kidz. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* TODO: Add your legal links */}
            <a href="#" className="text-gray-400 hover:text-white text-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer



