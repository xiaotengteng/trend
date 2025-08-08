import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  RefreshCw,
  XCircle,
  Clock,
  CreditCard,
  AlertTriangle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Info,
  CheckCircle
} from "lucide-react";

export default function RefundPolicyPage() {
  const lastUpdated = "January 1, 2024";

  const cancellationPolicies = [
    {
      type: "Domestic Flights",
      timeline: "24+ hours before departure",
      fee: "₹2,500 + airline charges",
      refund: "Balance amount refunded within 7-10 business days"
    },
    {
      type: "International Flights",
      timeline: "48+ hours before departure",
      fee: "₹5,000 + airline charges",
      refund: "Balance amount refunded within 10-15 business days"
    },
    {
      type: "Hotel Bookings",
      timeline: "48+ hours before check-in",
      fee: "₹1,000 + hotel charges",
      refund: "Balance amount refunded within 5-7 business days"
    },
    {
      type: "Holiday Packages",
      timeline: "7+ days before travel",
      fee: "25% of package cost",
      refund: "75% refunded within 10-15 business days"
    },
    {
      type: "Car Rentals",
      timeline: "24+ hours before pickup",
      fee: "₹500 + vendor charges",
      refund: "Balance amount refunded within 3-5 business days"
    },
    {
      type: "Group Tours",
      timeline: "15+ days before travel",
      fee: "30% of tour cost",
      refund: "70% refunded within 15-21 business days"
    }
  ];

  const refundMethods = [
    {
      method: "Original Payment Method",
      timeframe: "7-15 business days",
      description: "Refund processed to the original card/account used for payment"
    },
    {
      method: "Bank Transfer",
      timeframe: "3-7 business days",
      description: "Direct bank transfer for cash payments or upon request"
    },
    {
      method: "Account Credit",
      timeframe: "Immediate",
      description: "Credit to your TRENDYTREND account for future bookings"
    }
  ];

  const nonRefundableItems = [
    "Service fees and processing charges",
    "Visa application fees",
    "Travel insurance premiums",
    "Airport taxes and fuel surcharges",
    "Third-party booking fees",
    "No-show or unused services"
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Policy Information</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Refund & Cancellation Policy
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Our comprehensive refund and cancellation policy designed to provide
              transparency and fairness for all your travel bookings.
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
              <RefreshCw className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">Policy Overview</h2>
            </div>
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  At TRENDYTREND TRANSPORT PRIVATE LIMITED, we understand that travel plans may change.
                  This policy outlines our refund and cancellation procedures to ensure transparency
                  and help you make informed decisions about your travel bookings.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Cancellation Policy */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Cancellation Policy</h3>

            <Card className="border-yellow-200 bg-yellow-50 mb-6">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-800 mb-2">Important Notice</p>
                    <p className="text-yellow-700">
                      Cancellation charges vary by service type and timing. Please review the
                      specific terms for your booking type below.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white border border-gray-200 rounded-lg">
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
                      Refund Process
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
                      <td className="px-6 py-4 text-sm text-gray-700">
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
                <li>• Cancellations must be requested in writing via email or through our customer portal</li>
                <li>• Cancellation charges are applicable from the time of booking confirmation</li>
                <li>• No refund for no-shows or unused services without prior cancellation</li>
                <li>• Peak season and festival periods may have different cancellation terms</li>
                <li>• Group bookings (10+ people) have separate cancellation policies</li>
                <li>• Force majeure events may qualify for waived cancellation fees</li>
              </ul>
            </div>
          </div>

          {/* Refund Policy */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Refund Policy</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {refundMethods.map((method, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-3 p-2 bg-green-50 rounded-lg w-fit">
                      <CreditCard className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-lg">{method.method}</CardTitle>
                    <div className="text-sm text-gray-500">{method.timeframe}</div>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-600">
                      {method.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Refund Process</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">1</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Submit Request</h5>
                      <p className="text-sm text-gray-600">
                        Contact us with your booking details and cancellation request
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">2</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Review & Approval</h5>
                      <p className="text-sm text-gray-600">
                        We review your request and calculate applicable charges
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">3</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Process Refund</h5>
                      <p className="text-sm text-gray-600">
                        Refund is initiated to your original payment method
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-blue-600 font-bold">4</span>
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Confirmation</h5>
                      <p className="text-sm text-gray-600">
                        You receive confirmation once the refund is processed
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          {/* Non-Refundable Items */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Non-Refundable Items</h3>

            <Card className="border-red-200 bg-red-50 mb-6">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-800 mb-2">Please Note</p>
                    <p className="text-red-700">
                      The following items are non-refundable under all circumstances.
                      Please consider these charges when making your booking.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nonRefundableItems.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Circumstances */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Special Circumstances</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Force Majeure Events</h4>
                <p className="text-gray-700 mb-4">
                  In case of force majeure events (natural disasters, war, pandemic, government restrictions),
                  special consideration may be given for cancellations and refunds.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Travel advisories and government restrictions</li>
                  <li>• Natural disasters affecting travel</li>
                  <li>• Medical emergencies (with valid documentation)</li>
                  <li>• Airline/service provider cancellations</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Travel Insurance</h4>
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <Info className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-800 mb-2">Recommendation</p>
                        <p className="text-green-700">
                          We strongly recommend purchasing comprehensive travel insurance to protect
                          against unforeseen circumstances that may affect your travel plans.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* How to Cancel */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">How to Request Cancellation or Refund</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Methods</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Phone</p>
                      <p className="text-sm text-gray-600">+91 8260377464</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-600">petersteger904@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">Office</p>
                      <p className="text-sm text-gray-600">
                        PLOT NO-A/69, KHARVELA NAGAR UNIT-3<br />
                        Kharavela Nagar, Bhubaneswar<br />
                        Khorda- 751001, Orissa, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Required Information</h4>
                <div className="space-y-3">
                  {[
                    "Booking reference number",
                    "Passenger/guest names",
                    "Travel dates",
                    "Reason for cancellation",
                    "Preferred refund method",
                    "Contact information"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Dispute Resolution */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Dispute Resolution</h3>

            <p className="text-gray-700 mb-6">
              If you disagree with our cancellation or refund decision, you may:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 font-bold">1</span>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Escalate to Manager</h5>
                  <p className="text-sm text-gray-600">
                    Request escalation to our customer service manager
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 font-bold">2</span>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-2">Written Complaint</h5>
                  <p className="text-sm text-gray-600">
                    Submit a formal written complaint with supporting documentation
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
                    Seek resolution through appropriate consumer forums
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="text-center">
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-8">
                <h4 className="text-xl font-semibold text-blue-800 mb-3">
                  Need Help with Cancellation or Refund?
                </h4>
                <p className="text-blue-700 mb-6">
                  Our customer service team is here to assist you with your cancellation
                  and refund requests. Contact us for personalized support.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                      Contact Support
                    </Button>
                  </Link>
                  <Link href="tel:+918260377464">
                    <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-100 px-8">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
