"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/auth-context";
import {
  Plane,
  Hotel,
  Car,
  Users,
  Calendar,
  MapPin,
  Clock,
  Star,
  BookOpen,
  CreditCard,
  User,
  Phone,
  Mail,
  Edit
} from "lucide-react";

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Show login redirect if not authenticated
  if (!isAuthenticated || !user) {
    return null; // Will redirect via useEffect
  }

  const recentBookings = [
    {
      id: "TT001",
      type: "flight",
      title: "Delhi to Mumbai",
      date: "2024-01-15",
      status: "confirmed",
      amount: "₹12,500"
    },
    {
      id: "TT002",
      type: "hotel",
      title: "The Taj Mahal Hotel, Mumbai",
      date: "2024-01-16",
      status: "confirmed",
      amount: "₹8,500"
    },
    {
      id: "TT003",
      type: "car",
      title: "Airport Transfer - Mumbai",
      date: "2024-01-15",
      status: "completed",
      amount: "₹1,200"
    }
  ];

  const upcomingTrips = [
    {
      destination: "Goa",
      date: "2024-02-10",
      type: "Holiday Package",
      status: "Confirmed"
    },
    {
      destination: "Kerala",
      date: "2024-03-15",
      type: "Family Trip",
      status: "Planning"
    }
  ];

  const quickActions = [
    {
      icon: <Plane className="h-6 w-6 text-blue-600" />,
      title: "Book Flight",
      description: "Find and book domestic & international flights",
      href: "/services"
    },
    {
      icon: <Hotel className="h-6 w-6 text-blue-600" />,
      title: "Book Hotel",
      description: "Reserve hotels and holiday packages",
      href: "/services"
    },
    {
      icon: <Car className="h-6 w-6 text-blue-600" />,
      title: "Car Rental",
      description: "Rent a car or book transfers",
      href: "/services"
    },
    {
      icon: <Users className="h-6 w-6 text-blue-600" />,
      title: "Group Tour",
      description: "Plan group trips and tours",
      href: "/services"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return 'bg-green-100 text-green-600';
      case 'completed': return 'bg-blue-100 text-blue-600';
      case 'planning': return 'bg-yellow-100 text-yellow-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight': return <Plane className="h-5 w-5 text-blue-600" />;
      case 'hotel': return <Hotel className="h-5 w-5 text-blue-600" />;
      case 'car': return <Car className="h-5 w-5 text-blue-600" />;
      default: return <MapPin className="h-5 w-5 text-blue-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user.firstName}! 👋
              </h1>
              <p className="text-gray-600">
                Here's your travel dashboard. Plan your next adventure!
              </p>
            </div>

          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Cities Visited</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                </div>
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Money Saved</p>
                  <p className="text-2xl font-bold text-gray-900">₹15K</p>
                </div>
                <CreditCard className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Member Level</p>
                  <p className="text-2xl font-bold text-gray-900">Gold</p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plane className="h-5 w-5 text-blue-600" />
                  <span>Quick Actions</span>
                </CardTitle>
                <CardDescription>
                  Start planning your next trip with these quick booking options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <Link key={index} href={action.href}>
                      <Card className="hover:shadow-md transition-shadow cursor-pointer border border-gray-200 hover:border-blue-300">
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 bg-blue-50 rounded-lg">
                              {action.icon}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-1">
                                {action.title}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {action.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Recent Bookings</span>
                </CardTitle>
                <CardDescription>
                  Your latest travel bookings and activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white rounded-lg">
                          {getTypeIcon(booking.type)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{booking.title}</p>
                          <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                          <p className="text-sm text-gray-600">{booking.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{booking.amount}</p>
                        <Badge className={`${getStatusColor(booking.status)} mt-1`}>
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                    View All Bookings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Profile & Upcoming */}
          <div className="space-y-8">
            {/* Profile Card */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-blue-600" />
                    <span>Profile</span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <User className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{user.fullName}</h3>
                  <p className="text-sm text-gray-600 capitalize">{user.memberLevel} Member</p>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{user.phone}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{user.city}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      Member since {new Date(user.registeredAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long'
                      })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Trips */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span>Upcoming Trips</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTrips.map((trip, index) => (
                    <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{trip.destination}</h3>
                        <Badge className={getStatusColor(trip.status)}>
                          {trip.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{trip.type}</p>
                      <p className="text-sm text-gray-600">{trip.date}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link href="/services">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Plan New Trip
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Support */}
            <Card className="border-0 shadow-md bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 mx-auto mb-3 text-yellow-300" />
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Our travel experts are here to assist you 24/7
                </p>
                <Link href="/contact">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 w-full">
                    Contact Support
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
