import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Home,
  Plane,
  Phone,
  ArrowLeft,
  Search
} from "lucide-react";

export default function NotFound() {
  const popularPages = [
    {
      icon: <Home className="h-5 w-5 text-blue-600" />,
      title: "Home",
      description: "Return to our homepage",
      href: "/"
    },
    {
      icon: <Plane className="h-5 w-5 text-blue-600" />,
      title: "Travel Packages",
      description: "Browse our travel deals",
      href: "/packages"
    },
    {
      icon: <MapPin className="h-5 w-5 text-blue-600" />,
      title: "Services",
      description: "Explore our travel services",
      href: "/services"
    },
    {
      icon: <Phone className="h-5 w-5 text-blue-600" />,
      title: "Contact Us",
      description: "Get in touch with our team",
      href: "/contact"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* 404 Visual */}
          <div className="mb-8">
            <div className="text-8xl md:text-9xl font-bold text-blue-600 mb-4">
              404
            </div>
            <div className="text-6xl mb-6">✈️</div>
          </div>

          {/* Error Message */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Oops! Page Not Found
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              It looks like you've wandered off the beaten path. The page you're looking for
              doesn't exist or may have been moved to a new destination.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-3">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Go Back Home
                </Button>
              </Link>
              <Link href="/packages">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
                  <Search className="h-4 w-4 mr-2" />
                  Browse Packages
                </Button>
              </Link>
            </div>
          </div>

          {/* Popular Pages */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Popular Destinations on Our Site
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularPages.map((page, index) => (
                <Link key={index} href={page.href}>
                  <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                        {page.icon}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {page.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {page.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Help Section */}
          <Card className="border-blue-200 bg-blue-50 max-w-2xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">
                Need Help Finding Something?
              </h3>
              <p className="text-blue-700 mb-4">
                Our travel experts are here to help you find exactly what you're looking for.
                Don't hesitate to reach out!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-100">
                    Contact Support
                  </Button>
                </Link>
                <Link href="tel:+918260377464">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-100">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Us Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              Error Code: 404 | Page Not Found<br />
              If you believe this is a mistake, please contact our support team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
