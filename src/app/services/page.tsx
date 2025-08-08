import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Plane,
  Hotel,
  Building2,
  Car,
  Users,
  FileText,
  MapPin,
  Clock,
  Phone,
  Shield,
  CreditCard,
  CheckCircle
} from "lucide-react";

export default function ServicesPage() {
  const mainServices = [
    {
      icon: <Plane className="h-12 w-12 text-blue-600" />,
      title: "Domestic and International Flight Bookings",
      description: "Book flights to destinations across India and around the world with our extensive network of airline partners.",
      features: [
        "Competitive prices and exclusive deals",
        "Flexible booking and cancellation policies",
        "24/7 booking support",
        "Seat selection and meal preferences",
        "Group booking discounts"
      ],
      ctaText: "Book Flight"
    },
    {
      icon: <Hotel className="h-12 w-12 text-blue-600" />,
      title: "Hotel Reservations and Holiday Packages",
      description: "From luxury resorts to budget accommodations, we offer a wide range of hotels and complete holiday packages.",
      features: [
        "Hand-picked hotels and resorts",
        "All-inclusive holiday packages",
        "Honeymoon and family packages",
        "Best price guarantee",
        "Customizable itineraries"
      ],
      ctaText: "View Packages"
    },
    {
      icon: <Building2 className="h-12 w-12 text-blue-600" />,
      title: "Corporate Travel Solutions",
      description: "Streamlined business travel management with dedicated account managers and comprehensive reporting.",
      features: [
        "Dedicated account management",
        "Online booking platform",
        "Expense management tools",
        "Travel policy compliance",
        "24/7 emergency support"
      ],
      ctaText: "Get Corporate Quote"
    },
    {
      icon: <Car className="h-12 w-12 text-blue-600" />,
      title: "Car Rentals and Airport Transfers",
      description: "Reliable transportation solutions including car rentals, airport transfers, and chauffeur services.",
      features: [
        "Wide range of vehicles",
        "Professional drivers",
        "Airport pickup and drop-off",
        "Hourly and daily rentals",
        "GPS-enabled vehicles"
      ],
      ctaText: "Book Transfer"
    },
    {
      icon: <Users className="h-12 w-12 text-blue-600" />,
      title: "Group Tours and Custom Itineraries",
      description: "Organized group tours and personalized travel itineraries designed to match your interests and budget.",
      features: [
        "Expert tour guides",
        "Cultural and adventure tours",
        "Educational group trips",
        "Customized itineraries",
        "Group discounts available"
      ],
      ctaText: "Plan Tour"
    },
    {
      icon: <FileText className="h-12 w-12 text-blue-600" />,
      title: "Visa Assistance & Travel Insurance",
      description: "Complete visa processing assistance and comprehensive travel insurance to protect your journey.",
      features: [
        "Visa application assistance",
        "Document verification",
        "Travel insurance coverage",
        "Emergency assistance",
        "Claim support services"
      ],
      ctaText: "Apply Now"
    }
  ];

  const additionalServices = [
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: "Travel Insurance",
      description: "Comprehensive coverage for medical emergencies, trip cancellations, and lost baggage."
    },
    {
      icon: <CreditCard className="h-6 w-6 text-blue-600" />,
      title: "Foreign Exchange",
      description: "Best exchange rates for foreign currency and forex cards for international travel."
    },
    {
      icon: <Phone className="h-6 w-6 text-blue-600" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your travel needs and emergencies."
    },
    {
      icon: <MapPin className="h-6 w-6 text-blue-600" />,
      title: "Travel Consultation",
      description: "Expert advice on destinations, travel requirements, and best travel practices."
    }
  ];

  const benefits = [
    "Best Price Guarantee",
    "Flexible Booking Options",
    "24/7 Customer Support",
    "Trusted Travel Partners",
    "Secure Payment Gateway",
    "Instant Confirmation"
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Complete Travel Solutions
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              From flight bookings to custom itineraries, we provide comprehensive travel services
              to make your journey seamless and memorable.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Core Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Perfect Travel
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive range of services ensures every aspect of your travel
              is taken care of with professional expertise and attention to detail.
            </p>
          </div>

          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>


                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 p-8">
                    <div className="text-center">
                      <div className="mx-auto mb-6 p-4 bg-white rounded-full w-fit shadow-md">
                        {service.icon}
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-4">
                        Professional Service
                      </h4>
                      <p className="text-gray-600">
                        Our experienced team ensures every detail is handled with care and expertise,
                        providing you with peace of mind throughout your journey.
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Additional Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Value-Added Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Enhance your travel experience with our additional services designed
              to provide extra convenience and peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Travel with Confidence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              When you choose TRENDYTREND TRANSPORT, you're choosing reliability,
              expertise, and exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-600 mb-8">
              Ready to start planning your next adventure? Our travel experts are here to help!
            </p>
            <div className="flex justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple Booking Process
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Getting your perfect travel experience is just three easy steps away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-6 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-2xl font-bold text-blue-900">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <p className="text-blue-100">
                Reach out to us via phone, email, or our contact form with your travel requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-2xl font-bold text-blue-900">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Get Customized Quote</h3>
              <p className="text-blue-100">
                Our experts will create a personalized travel plan and provide you with the best quote.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-2xl font-bold text-blue-900">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Book & Travel</h3>
              <p className="text-blue-100">
                Confirm your booking and get ready for an amazing travel experience with our support.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" className="bg-yellow-500 text-blue-900 hover:bg-yellow-400 font-semibold px-8 py-3">
                Start Your Journey Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
