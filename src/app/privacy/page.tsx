import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Eye,
  Lock,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Users,
  AlertCircle
} from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 1, 2024";

  const dataTypes = [
    {
      icon: <Users className="h-5 w-5 text-blue-600" />,
      title: "Personal Information",
      description: "Name, email, phone number, address, date of birth, passport details"
    },
    {
      icon: <MapPin className="h-5 w-5 text-blue-600" />,
      title: "Travel Preferences",
      description: "Destination preferences, travel dates, accommodation choices, dietary requirements"
    },
    {
      icon: <Calendar className="h-5 w-5 text-blue-600" />,
      title: "Booking Information",
      description: "Booking history, payment details, travel itineraries, special requests"
    },
    {
      icon: <Eye className="h-5 w-5 text-blue-600" />,
      title: "Usage Data",
      description: "Website interactions, IP address, browser type, pages visited, time spent"
    }
  ];

  const rights = [
    "Access your personal data and receive a copy",
    "Correct inaccurate or incomplete information",
    "Delete your personal data (right to be forgotten)",
    "Restrict or object to data processing",
    "Data portability - transfer your data",
    "Withdraw consent at any time"
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">Legal Information</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how TRENDYTREND TRANSPORT
              collects, uses, and protects your personal information.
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
              <Shield className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">Our Commitment to Privacy</h2>
            </div>
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  TRENDYTREND TRANSPORT PRIVATE LIMITED ("we," "our," or "us") is committed to protecting
                  and respecting your privacy. This Privacy Policy explains how we collect, use, disclose,
                  and safeguard your information when you visit our website, use our services, or interact
                  with us in any way.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Information We Collect */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Information We Collect</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {dataTypes.map((type, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        {type.icon}
                      </div>
                      <CardTitle className="text-lg">{type.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">
                      {type.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Information You Provide Directly</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Account registration and profile information</li>
                  <li>• Booking and reservation details</li>
                  <li>• Payment and billing information</li>
                  <li>• Communication preferences</li>
                  <li>• Customer service interactions</li>
                  <li>• Survey responses and feedback</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Information We Collect Automatically</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Device and browser information</li>
                  <li>• IP address and location data</li>
                  <li>• Website usage and navigation patterns</li>
                  <li>• Cookies and similar tracking technologies</li>
                  <li>• Referral sources and search terms</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">How We Use Your Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Service Delivery</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Process bookings and reservations</li>
                  <li>• Arrange travel services</li>
                  <li>• Manage customer accounts</li>
                  <li>• Provide customer support</li>
                  <li>• Send booking confirmations</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Communication</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Send travel updates and notifications</li>
                  <li>• Provide promotional offers</li>
                  <li>• Share travel tips and guides</li>
                  <li>• Conduct customer surveys</li>
                  <li>• Send important service announcements</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Improvement & Analytics</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Analyze website performance</li>
                  <li>• Improve our services</li>
                  <li>• Personalize user experience</li>
                  <li>• Develop new features</li>
                  <li>• Monitor service quality</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Legal & Security</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Comply with legal obligations</li>
                  <li>• Prevent fraud and abuse</li>
                  <li>• Protect user safety</li>
                  <li>• Resolve disputes</li>
                  <li>• Enforce our terms of service</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Information Sharing */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Information Sharing and Disclosure</h3>

            <Card className="border-yellow-200 bg-yellow-50 mb-6">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-800 mb-2">Important Note</p>
                    <p className="text-yellow-700">
                      We do not sell, trade, or rent your personal information to third parties.
                      We only share information as described below and with your consent.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Service Providers</h4>
                <p className="text-gray-700 mb-2">
                  We work with trusted third-party service providers to deliver our services:
                </p>
                <ul className="space-y-1 text-gray-700 ml-4">
                  <li>• Airlines, hotels, and car rental companies</li>
                  <li>• Payment processors and financial institutions</li>
                  <li>• Technology and hosting providers</li>
                  <li>• Marketing and analytics services</li>
                  <li>• Customer support platforms</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Legal Requirements</h4>
                <p className="text-gray-700">
                  We may disclose your information when required by law, to comply with legal processes,
                  protect our rights, or ensure the safety of our users and the public.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Business Transfers</h4>
                <p className="text-gray-700">
                  In the event of a merger, acquisition, or sale of our business, your information
                  may be transferred as part of that transaction, subject to equivalent privacy protections.
                </p>
              </div>
            </div>
          </div>

          {/* Data Security */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Data Security</h3>

            <Card className="border-green-200 bg-green-50 mb-6">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Lock className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800 mb-2">Security Measures</p>
                    <p className="text-green-700">
                      We implement industry-standard security measures to protect your personal information
                      from unauthorized access, alteration, disclosure, or destruction.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Technical Safeguards</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• SSL encryption for data transmission</li>
                  <li>• Secure server infrastructure</li>
                  <li>• Regular security audits</li>
                  <li>• Access controls and authentication</li>
                  <li>• Data backup and recovery systems</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Organizational Measures</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Employee training on data protection</li>
                  <li>• Limited access on need-to-know basis</li>
                  <li>• Regular security awareness programs</li>
                  <li>• Incident response procedures</li>
                  <li>• Third-party security assessments</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Your Rights */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Privacy Rights</h3>

            <p className="text-gray-700 mb-6">
              You have the following rights regarding your personal information:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {rights.map((right, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{right}</span>
                </div>
              ))}
            </div>

            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <p className="text-blue-800">
                  <strong>How to Exercise Your Rights:</strong> To exercise any of these rights,
                  please contact us using the information provided below. We will respond to your
                  request within 30 days and may require verification of your identity.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Cookies */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Cookies and Tracking Technologies</h3>

            <div className="space-y-6">
              <p className="text-gray-700">
                We use cookies and similar technologies to enhance your browsing experience,
                analyze site traffic, and personalize content and advertisements.
              </p>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Types of Cookies We Use</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">Essential Cookies</h5>
                    <p className="text-sm text-gray-600 mb-3">Required for basic site functionality</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Session management</li>
                      <li>• Security features</li>
                      <li>• Login authentication</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">Analytics Cookies</h5>
                    <p className="text-sm text-gray-600 mb-3">Help us understand how you use our site</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Usage statistics</li>
                      <li>• Performance monitoring</li>
                      <li>• Error tracking</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">Preference Cookies</h5>
                    <p className="text-sm text-gray-600 mb-3">Remember your choices and settings</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Language preferences</li>
                      <li>• Display settings</li>
                      <li>• Search filters</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">Marketing Cookies</h5>
                    <p className="text-sm text-gray-600 mb-3">Deliver relevant advertisements</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Targeted advertising</li>
                      <li>• Social media integration</li>
                      <li>• Campaign tracking</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Managing Cookies</h4>
                <p className="text-gray-700">
                  You can control and manage cookies through your browser settings. Please note that
                  disabling certain cookies may affect the functionality of our website.
                </p>
              </div>
            </div>
          </div>

          {/* Data Retention */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Data Retention</h3>

            <div className="space-y-4">
              <p className="text-gray-700">
                We retain your personal information only for as long as necessary to fulfill the purposes
                outlined in this Privacy Policy, unless a longer retention period is required by law.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Typical Retention Periods</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Account information: Until account deletion</li>
                    <li>• Booking records: 7 years for tax purposes</li>
                    <li>• Communication logs: 3 years</li>
                    <li>• Website analytics: 2 years</li>
                    <li>• Marketing data: Until unsubscribed</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Factors Considered</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Legal and regulatory requirements</li>
                    <li>• Business and operational needs</li>
                    <li>• Security and fraud prevention</li>
                    <li>• User preferences and consent</li>
                    <li>• Technical limitations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* International Transfers */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">International Data Transfers</h3>

            <p className="text-gray-700 mb-4">
              As a travel service provider, we may need to transfer your information to other countries
              to facilitate your bookings and provide services. We ensure appropriate safeguards are in place.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Transfer Safeguards</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Adequacy decisions by regulatory authorities</li>
                  <li>• Standard contractual clauses</li>
                  <li>• Binding corporate rules</li>
                  <li>• Certification schemes</li>
                  <li>• Your explicit consent</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Common Transfer Purposes</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Flight and hotel bookings</li>
                  <li>• Visa and immigration services</li>
                  <li>• Payment processing</li>
                  <li>• Customer support services</li>
                  <li>• Emergency assistance abroad</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Children's Privacy */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Children's Privacy</h3>

            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="p-6">
                <p className="text-orange-800">
                  <strong>Age Restriction:</strong> Our services are not intended for children under 13 years
                  of age. We do not knowingly collect personal information from children under 13. If you
                  are a parent or guardian and believe your child has provided us with personal information,
                  please contact us immediately.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h3>

            <p className="text-gray-700 mb-6">
              If you have any questions about this Privacy Policy or our privacy practices,
              please contact us using the information below:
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
                    <h4 className="font-semibold text-gray-900 mb-4">Data Protection Officer</h4>
                    <p className="text-sm text-gray-700 mb-4">
                      For specific privacy concerns or to exercise your data protection rights,
                      you can reach our Data Protection Officer at:
                    </p>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-gray-700">privacy@trendytrendtransport.com</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Updates */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Policy Updates</h3>

            <p className="text-gray-700 mb-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices,
              technology, legal requirements, or other factors. We will notify you of any material
              changes by:
            </p>

            <ul className="space-y-2 text-gray-700 mb-6">
              <li>• Posting the updated policy on our website</li>
              <li>• Sending email notifications to registered users</li>
              <li>• Displaying prominent notices on our platform</li>
              <li>• Updating the "Last Modified" date at the top</li>
            </ul>

            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <p className="text-blue-800">
                  <strong>Your Continued Use:</strong> By continuing to use our services after any changes
                  to this Privacy Policy, you acknowledge that you have read and accepted the updated terms.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                  Contact Us About Privacy
                </Button>
              </Link>
              <Link href="/terms">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8">
                  View Terms of Service
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
