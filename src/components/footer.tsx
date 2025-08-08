import Link from "next/link";
import { Phone, Mail, MapPin, Plane, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">TRENDYTREND</h3>
                <p className="text-sm text-gray-300">TRANSPORT PVT LTD</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted travel partner for domestic and international journeys.
              Experience seamless travel solutions with our comprehensive services.
            </p>
            <div className="flex space-x-3">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors block">
                Home
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors block">
                About Us
              </Link>
              <Link href="/services" className="text-gray-300 hover:text-white transition-colors block">
                Services
              </Link>
              <Link href="/packages" className="text-gray-300 hover:text-white transition-colors block">
                Packages & Pricing
              </Link>
              <Link href="/contact" className="text-gray-300 hover:text-white transition-colors block">
                Contact Us
              </Link>
              <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors block">
                Dashboard
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">Flight Bookings</p>
              <p className="text-gray-300">Hotel Reservations</p>
              <p className="text-gray-300">Corporate Travel</p>
              <p className="text-gray-300">Car Rentals</p>
              <p className="text-gray-300">Group Tours</p>
              <p className="text-gray-300">Visa Assistance</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  PLOT NO-A/69, KHARVELA NAGAR UNIT-3,<br />
                  Kharavela Nagar, Bhubaneswar,<br />
                  Khorda- 751001, Orissa, India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <p className="text-gray-300 text-sm">+91 8260377464</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <p className="text-gray-300 text-sm">petersteger904@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} TRENDYTREND TRANSPORT PRIVATE LIMITED. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 mt-2 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/refund-policy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Refund & Cancellation
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
