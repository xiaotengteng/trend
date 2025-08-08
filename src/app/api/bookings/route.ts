import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

interface BookingInquiry {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  packageType: string;
  packageName: string;
  packagePrice: string;
  travelDate?: string;
  numberOfTravelers: number;
  specialRequests?: string;
  inquiryType: 'booking' | 'quote' | 'info';
  submittedAt: string;
  status: 'pending' | 'contacted' | 'confirmed' | 'cancelled';
}

const DATA_DIR = path.join(process.cwd(), 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize bookings file if it doesn't exist
if (!fs.existsSync(BOOKINGS_FILE)) {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2));
}

function generateId(): string {
  return 'booking_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function getBookings(): BookingInquiry[] {
  try {
    const data = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading bookings file:', error);
    return [];
  }
}

function saveBooking(booking: BookingInquiry): void {
  try {
    const bookings = getBookings();
    bookings.push(booking);
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  } catch (error) {
    console.error('Error saving booking:', error);
    throw new Error('Failed to save booking');
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      packageType,
      packageName,
      packagePrice,
      travelDate,
      numberOfTravelers,
      specialRequests,
      inquiryType = 'booking'
    } = body;

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !packageType || !packageName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate number of travelers
    const travelers = parseInt(numberOfTravelers) || 1;
    if (travelers < 1 || travelers > 50) {
      return NextResponse.json(
        { error: 'Number of travelers must be between 1 and 50' },
        { status: 400 }
      );
    }

    // Create booking inquiry
    const bookingInquiry: BookingInquiry = {
      id: generateId(),
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
      packageType: packageType.trim(),
      packageName: packageName.trim(),
      packagePrice: packagePrice || '',
      travelDate: travelDate || '',
      numberOfTravelers: travelers,
      specialRequests: specialRequests?.trim() || '',
      inquiryType,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };

    // Save booking inquiry
    saveBooking(bookingInquiry);

    // In a real application, you would send email notifications here
    console.log('New booking inquiry:', bookingInquiry);

    const responseMessage = inquiryType === 'quote'
      ? 'Thank you for your quote request! Our travel experts will provide you with a detailed quote within 24 hours.'
      : inquiryType === 'info'
      ? 'Thank you for your inquiry! We will provide you with detailed information shortly.'
      : 'Thank you for your booking request! We will confirm your booking and send you the details soon.';

    return NextResponse.json(
      {
        success: true,
        message: responseMessage,
        bookingId: bookingInquiry.id,
        estimatedResponse: '24 hours'
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Booking inquiry error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const customerId = searchParams.get('customerId');
    const status = searchParams.get('status');

    let bookings = getBookings();

    // Filter by customer email if provided
    if (customerId) {
      bookings = bookings.filter(booking =>
        booking.customerEmail.toLowerCase() === customerId.toLowerCase()
      );
    }

    // Filter by status if provided
    if (status) {
      bookings = bookings.filter(booking => booking.status === status);
    }

    // Return only public information
    const publicBookings = bookings.map(booking => ({
      id: booking.id,
      packageType: booking.packageType,
      packageName: booking.packageName,
      packagePrice: booking.packagePrice,
      travelDate: booking.travelDate,
      numberOfTravelers: booking.numberOfTravelers,
      inquiryType: booking.inquiryType,
      submittedAt: booking.submittedAt,
      status: booking.status
    }));

    return NextResponse.json({ bookings: publicBookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Update booking status (for admin use)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingId, status, notes } = body;

    if (!bookingId || !status) {
      return NextResponse.json(
        { error: 'Booking ID and status are required' },
        { status: 400 }
      );
    }

    const validStatuses = ['pending', 'contacted', 'confirmed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    const bookings = getBookings();
    const bookingIndex = bookings.findIndex(booking => booking.id === bookingId);

    if (bookingIndex === -1) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Update booking status
    bookings[bookingIndex].status = status;

    // Add notes if provided (you might want to extend the interface for this)
    if (notes) {
      (bookings[bookingIndex] as BookingInquiry & { notes?: string }).notes = notes;
    }

    // Save updated bookings
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));

    return NextResponse.json(
      {
        success: true,
        message: 'Booking status updated successfully',
        booking: bookings[bookingIndex]
      }
    );

  } catch (error) {
    console.error('Booking update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
