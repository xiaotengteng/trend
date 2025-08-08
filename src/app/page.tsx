import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Plane,
  Hotel,
  Building2,
  Car,
  Users,
  FileText,
  Phone,
  Star,
  CheckCircle,
  Globe,
  Clock,
  Award
} from "lucide-react";

export default function HomePage() {
  const services = [
    {
      icon: <Plane className="h-8 w-8 text-blue-600" />,
      title: "Flight Bookings",
      description: "Domestic and international flight reservations with competitive prices and flexible options."
    },
    {
      icon: <Hotel className="h-8 w-8 text-blue-600" />,
      title: "Hotel & Holiday Packages",
      description: "Luxury accommodations and complete holiday packages tailored to your preferences."
    },
    {
      icon: <Building2 className="h-8 w-8 text-blue-600" />,
      title: "Corporate Travel",
      description: "Professional business travel solutions with dedicated account management."
    },
    {
      icon: <Car className="h-8 w-8 text-blue-600" />,
      title: "Car Rentals & Transfers",
      description: "Reliable car rentals and comfortable airport transfer services."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Group Tours",
      description: "Customized group travel experiences and personalized itineraries."
    },
    {
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      title: "Visa & Insurance",
      description: "Complete visa assistance and comprehensive travel insurance coverage."
    }
  ];

  const features = [
    { icon: <Globe className="h-5 w-5" />, text: "Global Coverage" },
    { icon: <Clock className="h-5 w-5" />, text: "24/7 Support" },
    { icon: <Award className="h-5 w-5" />, text: "Trusted Partner" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "Best Prices" }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Bhubaneswar",
      rating: 5,
      comment: "Excellent service! They made our family trip to Europe seamless and memorable."
    },
    {
      name: "Priya Sharma",
      location: "Delhi",
      rating: 5,
      comment: "Professional corporate travel solutions. Highly recommend for business trips."
    },
    {
      name: "Amit Patel",
      location: "Mumbai",
      rating: 5,
      comment: "Great prices and fantastic customer service. Our go-to travel agency!"
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
              India's Trusted Travel Partner
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Journey Begins with
              <span className="text-yellow-300"> TRENDYTREND</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Experience seamless travel with our comprehensive services - from flight bookings
              to custom itineraries, we make every journey extraordinary.
            </p>
            <div className="flex justify-center">
              <Link href="/services">
                <Button size="lg" className="bg-yellow-500 text-blue-900 hover:bg-yellow-400 font-semibold px-8 py-3">
                  Book Now
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                  {feature.icon}
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Travel Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From flights to accommodations, we provide end-to-end travel services
              to make your journey comfortable and memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 space-x-4">
            <Link href="/services">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                View All Services
              </Button>
            </Link>
            <Link href="/packages">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                View Packages & Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-600">Why Choose Us</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Your Trusted Travel Partner Since Years
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                With years of experience in the travel industry, TRENDYTREND TRANSPORT
                has established itself as a reliable partner for all your travel needs.
                We pride ourselves on exceptional service and customer satisfaction.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Professional and experienced team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">24/7 customer support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Competitive pricing and best deals</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Customized travel solutions</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                    Learn More About Us
                  </Button>
                </Link>
                <Link href="tel:+918260377464">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600">Destinations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                  <div className="text-gray-600">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">5 Star</div>
                  <div className="text-gray-600">Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
              about their travel experiences with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Contact us today and let our travel experts help you plan the perfect trip.
            Your adventure awaits!
          </p>
          <div className="flex justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-yellow-500 text-blue-900 hover:bg-yellow-400 font-semibold px-8 py-3">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
