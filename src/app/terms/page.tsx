import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Scale,
  FileText,
  CreditCard,
  AlertTriangle,
  Shield,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  Plane
} from "lucide-react";
import Link from "next/link";

export default function TermsOfServicePage() {
  const lastUpdated = "January 1, 2024";

  const serviceTypes = [
    {
      icon: <Plane className="h-5 w-5 text-blue-600" />,
      title: "Flight Bookings",
      description: "Domestic and international flight reservations"
    },
    {
      icon: <Users className="h-5 w-5 text-blue-600" />,
      title: "Travel Packages",
      description: "Complete holiday and tour packages"
    },
    {
      icon: <Shield className="h-5 w-5 text-blue-600" />,
      title: "Travel Support",
      description: "24/7 customer assistance and emergency support"
    }
  ];

  const userResponsibilities = [
    "Provide accurate and complete information",
    "Ensure valid travel documents and visas",
    "Comply with airline and hotel policies",
    "Pay all fees and charges on time",
    "Inform us of special requirements",
    "Follow local laws and regulations"
  ];

  const cancellationPolicies = [
    {
      type: "Domestic Flights",
      timeline: "24+ hours before departure",
      fee: "₹2,500 + airline charges",
      refund: "Balance amount refunded"
    },
    {
      type: "International Flights",
      timeline: "48+ hours before departure",
      fee: "₹5,000 + airline charges",
      refund: "Balance amount refunded"
    },
    {
      type: "Hotel Bookings",
      timeline: "48+ hours before check-in",
      fee: "₹1,000 + hotel charges",
      refund: "Balance amount refunded"
    },
    {
      type: "Package Tours",
      timeline: "7+ days before travel",
      fee: "25% of package cost",
      refund: "75% refunded"
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Legal Terms</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              These terms govern your use of TRENDYTREND TRANSPORT services.
              Please read them carefully before using our platform.
            </p>
            <div className="mt-6 text-sm text-blue-200">
              Last updated: {lastUpdated}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Introduction */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <Scale className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">Agreement to Terms</h2>
            </div>
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Welcome to TRENDYTREND TRANSPORT PRIVATE LIMITED. These Terms of Service ("Terms")
                  constitute a legal agreement between you and TRENDYTREND TRANSPORT PRIVATE LIMITED
                  ("Company," "we," "our," or "us") regarding your use of our website, services,
                  and products. By accessing or using our services, you agree to be bound by these Terms.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Service Description */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Services</h3>

            <p className="text-gray-700 mb-6">
              TRENDYTREND TRANSPORT is a travel service provider offering comprehensive travel solutions
              including but not limited to:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {serviceTypes.map((service, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-3 p-2 bg-blue-50 rounded-lg w-fit">
                      {service.icon}
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <p className="text-gray-700">Our services include:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                <li>• Domestic and international flight bookings</li>
                <li>• Hotel reservations and accommodation</li>
                <li>• Holiday packages and custom itineraries</li>
                <li>• Corporate travel management</li>
                <li>• Car rentals and airport transfers</li>
                <li>• Group tours and travel arrangements</li>
                <li>• Visa assistance and travel insurance</li>
                <li>• 24/7 customer support and assistance</li>
              </ul>
            </div>
          </div>

          {/* Eligibility */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Eligibility and Account Requirements</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Age Requirements</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• You must be at least 18 years old to use our services</li>
                  <li>• Users under 18 must have parental consent and supervision</li>
                  <li>• You must have legal capacity to enter into binding contracts</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Account Responsibilities</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Maintain the confidentiality of your account credentials</li>
                  <li>• Notify us immediately of any unauthorized access</li>
                  <li>• Accept responsibility for all activities under your account</li>
                  <li>• Provide accurate and up-to-date information</li>
                </ul>
              </div>
            </div>
          </div>

          {/* User Responsibilities */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">User Responsibilities and Obligations</h3>

            <p className="text-gray-700 mb-6">
              As a user of our services, you agree to:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {userResponsibilities.map((responsibility, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                    ✓
                  </div>
                  <span className="text-gray-700">{responsibility}</span>
                </div>
              ))}
            </div>

            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-800 mb-2">Important Notice</p>
                    <p className="text-yellow-700">
                      Failure to comply with these responsibilities may result in service
                      restrictions, additional charges, or termination of your account.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking and Payment Terms */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Booking and Payment Terms</h3>

            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Booking Process</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-3">Reservation Confirmation</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Bookings are confirmed upon payment receipt</li>
                      <li>• Confirmation details sent via email/SMS</li>
                      <li>• Subject to availability at time of booking</li>
                      <li>• Prices may change before confirmation</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-800 mb-3">Documentation Requirements</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Valid passport for international travel</li>
                      <li>• Required visas and permits</li>
                      <li>• Health certificates if required</li>
                      <li>• Travel insurance documentation</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Payment Terms</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-3">Accepted Payment Methods</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Credit and debit cards</li>
                      <li>• Net banking transfers</li>
                      <li>• UPI and digital wallets</li>
                      <li>• Bank drafts and cheques</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-800 mb-3">Payment Schedule</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Domestic travel: Full payment at booking</li>
                      <li>• International travel: 50% advance, balance 7 days before</li>
                      <li>• Group bookings: 25% advance, staged payments</li>
                      <li>• Corporate accounts: Net 30 payment terms</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <CreditCard className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-800 mb-2">Payment Security</p>
                      <p className="text-red-700">
                        All payments are processed through secure, encrypted channels. We do not
                        store your complete payment information on our servers.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Cancellation and Refund Policy */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Cancellation and Refund Policy</h3>

            <p className="text-gray-700 mb-6">
              Cancellation policies vary by service type and are subject to supplier terms:
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white border border-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cancellation Timeline
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cancellation Fee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Refund Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {cancellationPolicies.map((policy, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {policy.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {policy.timeline}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {policy.fee}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {policy.refund}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900">Important Cancellation Notes</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• No refund for no-shows or unused services</li>
                <li>• Airline and hotel cancellation charges are additional</li>
                <li>• Refunds processed within 7-15 business days</li>
                <li>• Special fare tickets may be non-refundable</li>
                <li>• Group bookings have separate cancellation terms</li>
                <li>• Force majeure events may have different policies</li>
              </ul>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Limitation of Liability</h3>

            <Card className="border-orange-200 bg-orange-50 mb-6">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-orange-800 mb-2">Disclaimer</p>
                    <p className="text-orange-700">
                      TRENDYTREND TRANSPORT acts as an intermediary between you and travel service
                      providers. We are not liable for the acts, omissions, or defaults of such providers.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Service Provider Responsibility</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Airlines are responsible for flight operations and delays</li>
                  <li>• Hotels are responsible for accommodation standards</li>
                  <li>• Car rental companies are responsible for vehicle conditions</li>
                  <li>• Local operators are responsible for tour services</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Liability Limitations</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Our liability is limited to the total amount paid for services</li>
                  <li>• We are not liable for indirect, consequential, or punitive damages</li>
                  <li>• No liability for personal injury or property damage by third parties</li>
                  <li>• Force majeure events are beyond our control and liability</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Travel Insurance Recommendation</h4>
                <p className="text-gray-700">
                  We strongly recommend purchasing comprehensive travel insurance to protect
                  against unforeseen circumstances, medical emergencies, trip cancellations,
                  and other travel-related risks.
                </p>
              </div>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Intellectual Property Rights</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Our Content and Trademarks</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• All website content, design, and functionality are our property</li>
                  <li>• TRENDYTREND TRANSPORT name and logo are our trademarks</li>
                  <li>• Content is protected by copyright and other intellectual property laws</li>
                  <li>• Unauthorized use, reproduction, or distribution is prohibited</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Permitted Use</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Personal, non-commercial use of our website and services</li>
                  <li>• Downloading content for your personal travel planning</li>
                  <li>• Sharing our content with proper attribution</li>
                  <li>• Using our booking tools for legitimate travel purposes</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Prohibited Activities</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Commercial use without written permission</li>
                  <li>• Creating derivative works or modifications</li>
                  <li>• Reverse engineering or copying our systems</li>
                  <li>• Using our content for competing services</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Dispute Resolution */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Dispute Resolution</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Resolution Process</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">1</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Direct Communication</h5>
                      <p className="text-sm text-gray-600">
                        Contact our customer service team to resolve issues amicably
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">2</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Formal Complaint</h5>
                      <p className="text-sm text-gray-600">
                        Submit written complaint for escalated resolution
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">3</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Legal Recourse</h5>
                      <p className="text-sm text-gray-600">
                        Pursue resolution through appropriate legal channels
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Governing Law</h4>
                <p className="text-gray-700">
                  These Terms are governed by the laws of India. Any disputes shall be subject
                  to the exclusive jurisdiction of the courts in Bhubaneswar, Orissa, India.
                </p>
              </div>
            </div>
          </div>

          {/* Force Majeure */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Force Majeure</h3>

            <p className="text-gray-700 mb-4">
              Neither party shall be liable for any failure to perform due to causes beyond
              reasonable control, including but not limited to:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Natural Events</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Natural disasters and weather conditions</li>
                  <li>• Earthquakes, floods, and storms</li>
                  <li>• Pandemic and health emergencies</li>
                  <li>• Environmental catastrophes</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Human-Caused Events</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• War, terrorism, and civil unrest</li>
                  <li>• Government actions and travel bans</li>
                  <li>• Labor strikes and transportation disruptions</li>
                  <li>• Technical failures and cyber attacks</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Privacy and Data Protection */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Privacy and Data Protection</h3>

            <p className="text-gray-700 mb-4">
              Your privacy is important to us. Our collection, use, and protection of your
              personal information is governed by our Privacy Policy.
            </p>

            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800 mb-2">Data Protection Commitment</p>
                    <p className="text-green-700">
                      We implement appropriate security measures to protect your personal information
                      and comply with applicable data protection laws.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Modifications */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Modifications to Terms</h3>

            <div className="space-y-4">
              <p className="text-gray-700">
                We reserve the right to modify these Terms at any time. Changes will be effective
                immediately upon posting on our website.
              </p>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Notification of Changes</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Updated terms posted on our website</li>
                  <li>• Email notifications for material changes</li>
                  <li>• In-app notifications where applicable</li>
                  <li>• Social media announcements for significant updates</li>
                </ul>
              </div>

              <p className="text-gray-700">
                Your continued use of our services after any modifications constitutes acceptance
                of the updated Terms.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

            <p className="text-gray-700 mb-6">
              For questions about these Terms of Service or any legal matters, please contact us:
            </p>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">TRENDYTREND TRANSPORT PRIVATE LIMITED</h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-4 w-4 text-blue-600 mt-1" />
                        <div className="text-sm text-gray-700">
                          PLOT NO-A/69, KHARVELA NAGAR UNIT-3<br />
                          Kharavela Nagar, Bhubaneswar<br />
                          Khorda- 751001, Orissa, India
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-gray-700">+91 8260377464</span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-gray-700">petersteger904@gmail.com</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Legal Department</h4>
                    <p className="text-sm text-gray-700 mb-4">
                      For specific legal inquiries, contract matters, or dispute resolution:
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-gray-700">legal@trendytrendtransport.com</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-gray-700">Business Hours: 9 AM - 6 PM IST</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Acknowledgment */}
          <div className="mb-12">
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <h4 className="font-semibold text-blue-800 mb-3">Acknowledgment</h4>
                <p className="text-blue-700">
                  By using our services, you acknowledge that you have read, understood, and agree
                  to be bound by these Terms of Service. If you do not agree to these terms,
                  please do not use our services.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                  Contact Legal Team
                </Button>
              </Link>
              <Link href="/privacy">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8">
                  View Privacy Policy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
