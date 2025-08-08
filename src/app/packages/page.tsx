import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plane,
  Hotel,
  Car,
  Users,
  MapPin,
  Calendar,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Building2,
  Crown,
  Heart,
  Coffee
} from "lucide-react";

export default function PackagesPage() {
  const flightPackages = [
    {
      type: "Domestic Economy",
      price: "₹8,500",
      originalPrice: "₹12,000",
      discount: "29% OFF",
      destinations: ["Delhi", "Mumbai", "Bangalore", "Chennai"],
      features: [
        "Round-trip flights",
        "Free baggage allowance",
        "Meal included",
        "Free cancellation up to 24 hrs",
        "Seat selection"
      ],
      popular: false
    },
    {
      type: "Domestic Business",
      price: "₹18,500",
      originalPrice: "₹25,000",
      discount: "26% OFF",
      destinations: ["All major Indian cities"],
      features: [
        "Business class comfort",
        "Priority check-in",
        "Lounge access",
        "Extra baggage allowance",
        "Premium meals",
        "Fast-track security"
      ],
      popular: true
    },
    {
      type: "International Economy",
      price: "₹45,000",
      originalPrice: "₹65,000",
      discount: "31% OFF",
      destinations: ["Dubai", "Singapore", "Bangkok", "London"],
      features: [
        "Round-trip international flights",
        "30kg baggage allowance",
        "In-flight entertainment",
        "Travel insurance included",
        "Flexible dates"
      ],
      popular: false
    }
  ];

  const hotelPackages = [
    {
      category: "Budget Stay",
      price: "₹2,500",
      duration: "per night",
      rating: 3,
      features: [
        "Clean and comfortable rooms",
        "Free WiFi",
        "24/7 front desk",
        "Daily housekeeping",
        "Complimentary breakfast"
      ],
      locations: ["Goa", "Kerala", "Rajasthan", "Himachal"]
    },
    {
      category: "Luxury Resort",
      price: "₹12,500",
      duration: "per night",
      rating: 5,
      features: [
        "Premium ocean/mountain view",
        "Spa and wellness center",
        "Multiple restaurants",
        "Swimming pool and gym",
        "Concierge service",
        "Butler service"
      ],
      locations: ["Maldives", "Mauritius", "Bali", "Switzerland"],
      popular: true
    },
    {
      category: "Heritage Hotel",
      price: "₹6,500",
      duration: "per night",
      rating: 4,
      features: [
        "Historic architecture",
        "Traditional cuisine",
        "Cultural programs",
        "Guided heritage walks",
        "Antique furnishings"
      ],
      locations: ["Rajasthan", "Kerala", "Goa", "Tamil Nadu"]
    }
  ];

  const holidayPackages = [
    {
      destination: "Kerala Backwaters",
      duration: "5 Days / 4 Nights",
      price: "₹25,000",
      originalPrice: "₹35,000",
      image: "🌴",
      type: "Nature & Relaxation",
      inclusions: [
        "Houseboat stay (2 nights)",
        "Hotel accommodation (2 nights)",
        "All meals included",
        "Backwater cruise",
        "Ayurvedic spa session",
        "Airport transfers"
      ],
      highlights: [
        "Alleppey houseboat experience",
        "Munnar tea gardens",
        "Kochi sightseeing",
        "Traditional Kerala cuisine"
      ]
    },
    {
      destination: "Goa Beach Paradise",
      duration: "4 Days / 3 Nights",
      price: "₹18,000",
      originalPrice: "₹24,000",
      image: "🏖️",
      type: "Beach & Adventure",
      inclusions: [
        "Beach resort accommodation",
        "Daily breakfast & dinner",
        "Water sports activities",
        "Sunset cruise",
        "Airport transfers",
        "Local sightseeing"
      ],
      highlights: [
        "Water sports at Calangute",
        "Old Goa heritage tour",
        "Beach shack dining",
        "Spice plantation visit"
      ],
      popular: true
    },
    {
      destination: "Rajasthan Royal Tour",
      duration: "7 Days / 6 Nights",
      price: "₹45,000",
      originalPrice: "₹60,000",
      image: "🏰",
      type: "Heritage & Culture",
      inclusions: [
        "Heritage hotel stays",
        "All meals included",
        "Private car with driver",
        "Palace and fort entries",
        "Cultural shows",
        "Desert safari"
      ],
      highlights: [
        "Jaipur City Palace",
        "Udaipur Lake Palace",
        "Jaisalmer desert safari",
        "Traditional folk performances"
      ]
    },
    {
      destination: "Himachal Mountains",
      duration: "6 Days / 5 Nights",
      price: "₹32,000",
      originalPrice: "₹42,000",
      image: "⛰️",
      type: "Adventure & Trekking",
      inclusions: [
        "Mountain lodge accommodation",
        "All meals & packed lunches",
        "Professional guide",
        "Trekking equipment",
        "Transportation",
        "Camping experience"
      ],
      highlights: [
        "Manali adventure activities",
        "Solang Valley skiing",
        "Rohtang Pass expedition",
        "Hot springs relaxation"
      ]
    }
  ];

  const corporatePackages = [
    {
      plan: "Startup Package",
      price: "₹15,000",
      duration: "per employee/trip",
      features: [
        "Economy flights",
        "3-star accommodation",
        "Airport transfers",
        "Basic travel insurance",
        "24/7 support"
      ],
      ideal: "Small teams (1-10 employees)"
    },
    {
      plan: "Business Package",
      price: "₹35,000",
      duration: "per employee/trip",
      features: [
        "Premium economy flights",
        "4-star business hotels",
        "Private transfers",
        "Comprehensive insurance",
        "Dedicated account manager",
        "Flexible booking"
      ],
      ideal: "Medium companies (10-50 employees)",
      popular: true
    },
    {
      plan: "Enterprise Package",
      price: "₹75,000",
      duration: "per employee/trip",
      features: [
        "Business class flights",
        "5-star luxury hotels",
        "Chauffeur services",
        "VIP lounge access",
        "Priority handling",
        "Custom itineraries",
        "Conference facilities"
      ],
      ideal: "Large corporations (50+ employees)"
    }
  ];

  const carRentalPackages = [
    {
      category: "Economy Cars",
      models: ["Maruti Swift", "Hyundai i20", "Tata Tiago"],
      pricePerDay: "₹1,500",
      pricePerWeek: "₹9,000",
      features: [
        "AC & Music System",
        "GPS Navigation",
        "Full insurance",
        "24/7 roadside assistance",
        "Free pickup/drop"
      ]
    },
    {
      category: "Premium SUVs",
      models: ["Toyota Innova", "Mahindra XUV500", "Honda CR-V"],
      pricePerDay: "₹3,500",
      pricePerWeek: "₹21,000",
      features: [
        "Spacious 7-seater",
        "Premium interiors",
        "Advanced safety features",
        "Professional driver available",
        "Toll & parking included"
      ],
      popular: true
    },
    {
      category: "Luxury Cars",
      models: ["BMW 3 Series", "Audi A4", "Mercedes C-Class"],
      pricePerDay: "₹8,500",
      pricePerWeek: "₹52,000",
      features: [
        "Luxury comfort",
        "Latest technology",
        "Chauffeur service",
        "VIP treatment",
        "Premium insurance"
      ]
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Travel Packages & Pricing</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Explore Our Travel Deals
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover amazing travel packages with competitive pricing.
              From budget-friendly trips to luxury experiences, we have something for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="holidays" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-12">
              <TabsTrigger value="holidays">Holiday Packages</TabsTrigger>
              <TabsTrigger value="flights">Flight Deals</TabsTrigger>
              <TabsTrigger value="hotels">Hotel Stays</TabsTrigger>
              <TabsTrigger value="corporate">Corporate Travel</TabsTrigger>
              <TabsTrigger value="cars">Car Rentals</TabsTrigger>
            </TabsList>

            {/* Holiday Packages */}
            <TabsContent value="holidays">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Holiday Packages</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Carefully curated holiday experiences with the best destinations,
                  accommodations, and activities included.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {holidayPackages.map((pkg, index) => (
                  <Card key={index} className={`border-0 shadow-lg hover:shadow-xl transition-shadow ${pkg.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {pkg.popular && (
                      <div className="bg-blue-600 text-white text-center py-2 rounded-t-lg">
                        <Badge className="bg-yellow-500 text-blue-900">Most Popular</Badge>
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-4xl">{pkg.image}</div>
                        <Badge className="bg-blue-100 text-blue-600">{pkg.type}</Badge>
                      </div>
                      <CardTitle className="text-2xl text-gray-900">{pkg.destination}</CardTitle>
                      <CardDescription className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{pkg.duration}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-3xl font-bold text-blue-600">{pkg.price}</span>
                          <span className="text-sm text-gray-500"> per person</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg text-gray-400 line-through">{pkg.originalPrice}</span>
                          <div className="text-green-600 font-semibold">
                            Save {parseInt(pkg.originalPrice.replace('₹', '').replace(',', '')) - parseInt(pkg.price.replace('₹', '').replace(',', ''))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Package Includes:</h4>
                        <div className="space-y-2">
                          {pkg.inclusions.map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-sm text-gray-600">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Highlights:</h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.highlights.map((highlight, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>


                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Flight Deals */}
            <TabsContent value="flights">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Flight Deals</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Competitive flight prices for domestic and international destinations
                  with flexible booking options.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {flightPackages.map((flight, index) => (
                  <Card key={index} className={`border-0 shadow-lg ${flight.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {flight.popular && (
                      <div className="bg-blue-600 text-white text-center py-2 rounded-t-lg">
                        <Crown className="h-4 w-4 inline mr-1" />
                        <span className="text-sm">Most Popular</span>
                      </div>
                    )}
                    <CardHeader className="text-center">
                      <Plane className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <CardTitle className="text-xl">{flight.type}</CardTitle>
                      <div className="space-y-2">
                        <div className="text-3xl font-bold text-blue-600">{flight.price}</div>
                        <div className="text-sm text-gray-500 line-through">{flight.originalPrice}</div>
                        <Badge className="bg-green-100 text-green-600">{flight.discount}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Popular Destinations:</h4>
                        <div className="flex flex-wrap gap-1">
                          {flight.destinations.map((dest, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {dest}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {flight.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        Search Flights
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Hotel Stays */}
            <TabsContent value="hotels">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Hotel Accommodations</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  From budget-friendly stays to luxury resorts, find the perfect
                  accommodation for your travel needs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {hotelPackages.map((hotel, index) => (
                  <Card key={index} className={`border-0 shadow-lg ${hotel.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {hotel.popular && (
                      <div className="bg-blue-600 text-white text-center py-2 rounded-t-lg">
                        <Heart className="h-4 w-4 inline mr-1" />
                        <span className="text-sm">Guest Favorite</span>
                      </div>
                    )}
                    <CardHeader className="text-center">
                      <Hotel className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <CardTitle className="text-xl">{hotel.category}</CardTitle>
                      <div className="flex justify-center mb-2">
                        {[...Array(hotel.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <div className="space-y-1">
                        <div className="text-3xl font-bold text-blue-600">{hotel.price}</div>
                        <div className="text-sm text-gray-500">{hotel.duration}</div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Available Locations:</h4>
                        <div className="flex flex-wrap gap-1">
                          {hotel.locations.map((location, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {location}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {hotel.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>


                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Corporate Travel */}
            <TabsContent value="corporate">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Corporate Travel Solutions</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Streamlined business travel packages designed for companies of all sizes
                  with dedicated support and flexible options.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {corporatePackages.map((corp, index) => (
                  <Card key={index} className={`border-0 shadow-lg ${corp.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {corp.popular && (
                      <div className="bg-blue-600 text-white text-center py-2 rounded-t-lg">
                        <Building2 className="h-4 w-4 inline mr-1" />
                        <span className="text-sm">Most Chosen</span>
                      </div>
                    )}
                    <CardHeader className="text-center">
                      <Building2 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <CardTitle className="text-xl">{corp.plan}</CardTitle>
                      <div className="space-y-1">
                        <div className="text-3xl font-bold text-blue-600">{corp.price}</div>
                        <div className="text-sm text-gray-500">{corp.duration}</div>
                      </div>
                      <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        {corp.ideal}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {corp.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>


                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Car Rentals */}
            <TabsContent value="cars">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Car Rental Services</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Reliable car rental options for all your transportation needs,
                  from economy cars to luxury vehicles.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {carRentalPackages.map((car, index) => (
                  <Card key={index} className={`border-0 shadow-lg ${car.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {car.popular && (
                      <div className="bg-blue-600 text-white text-center py-2 rounded-t-lg">
                        <Coffee className="h-4 w-4 inline mr-1" />
                        <span className="text-sm">Best Value</span>
                      </div>
                    )}
                    <CardHeader className="text-center">
                      <Car className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <CardTitle className="text-xl">{car.category}</CardTitle>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold text-blue-600">{car.pricePerDay}</div>
                        <div className="text-sm text-gray-500">per day</div>
                        <div className="text-lg font-semibold text-green-600">{car.pricePerWeek}</div>
                        <div className="text-xs text-gray-500">weekly rate</div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Available Models:</h4>
                        <div className="flex flex-wrap gap-1">
                          {car.models.map((model, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {model}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {car.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>


                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Book Your Dream Trip?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Contact our travel experts for personalized recommendations and exclusive deals
            tailored to your preferences and budget.
          </p>
          <div className="flex justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-yellow-500 text-blue-900 hover:bg-yellow-400 font-semibold px-8 py-3">
                Get Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
