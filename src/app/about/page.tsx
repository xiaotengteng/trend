import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Award,
  Globe,
  Heart,
  Target,
  Eye,
  CheckCircle,
  Phone,
  Mail
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-blue-600" />,
      title: "Customer First",
      description: "We prioritize our customers' needs and satisfaction above everything else."
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Excellence",
      description: "We strive for excellence in every service we provide and every interaction we have."
    },
    {
      icon: <Globe className="h-8 w-8 text-blue-600" />,
      title: "Global Reach",
      description: "We connect people across the world with our extensive network and partnerships."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Teamwork",
      description: "Our success is built on collaboration, mutual respect, and shared goals."
    }
  ];

  const achievements = [
    { number: "1000+", label: "Happy Customers" },
    { number: "500+", label: "Destinations Covered" },
    { number: "50+", label: "Travel Partners" },
    { number: "24/7", label: "Customer Support" }
  ];

  const team = [
    {
      name: "Rajesh Mohanty",
      position: "Founder & CEO",
      description: "With over 15 years in the travel industry, Rajesh leads our company with vision and expertise."
    },
    {
      name: "Priya Patel",
      position: "Head of Operations",
      description: "Priya ensures smooth operations and maintains our high standards of customer service."
    },
    {
      name: "Amit Kumar",
      position: "Travel Consultant",
      description: "Amit specializes in creating customized travel experiences for our valued clients."
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Your Trusted Travel Partner
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Since our inception, TRENDYTREND TRANSPORT PRIVATE LIMITED has been dedicated
              to making travel dreams a reality with personalized service and expert guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-600">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Building Dreams, One Journey at a Time
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in Bhubaneswar, Orissa, TRENDYTREND TRANSPORT PRIVATE LIMITED
                emerged from a simple vision: to make travel accessible, enjoyable, and
                memorable for everyone. What started as a small travel service has grown
                into a trusted partner for thousands of travelers across India.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our journey began with a commitment to providing personalized travel
                solutions that cater to the unique needs of each client. Today, we continue
                to uphold these values while embracing innovation and expanding our services
                to meet the evolving demands of modern travelers.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Established travel agency with proven track record</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Licensed and registered travel service provider</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Member of leading travel associations</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {achievement.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Mission & Vision</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Drives Us Forward
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-gray-900">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 text-lg leading-relaxed">
                  To provide exceptional travel services that exceed our customers' expectations
                  while ensuring safety, comfort, and value. We are committed to making every
                  journey a memorable experience through personalized service and attention to detail.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-gray-900">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 text-lg leading-relaxed">
                  To become India's most trusted travel partner, recognized for our innovation,
                  reliability, and customer-centric approach. We envision a future where travel
                  is seamless, accessible, and enriching for everyone.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Principles That Guide Us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our core values shape every decision we make and every service we provide,
              ensuring we always put our customers first.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl text-gray-900">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-600">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet the Experts Behind Your Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our experienced team of travel professionals is dedicated to making
              your travel dreams come true with personalized service and expert guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-md">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-10 w-10 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">{member.name}</CardTitle>
                  <p className="text-blue-600 font-medium">{member.position}</p>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {member.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Plan Your Next Adventure?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Get in touch with our travel experts today and let us help you create
            unforgettable memories.
          </p>
          <div className="flex justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-yellow-500 text-blue-900 hover:bg-yellow-400 font-semibold px-8 py-3">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
