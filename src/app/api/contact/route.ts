import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  submittedAt: string;
  status: 'new' | 'contacted' | 'closed';
}

const DATA_DIR = path.join(process.cwd(), 'data');
const CONTACT_FILE = path.join(DATA_DIR, 'contacts.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize contacts file if it doesn't exist
if (!fs.existsSync(CONTACT_FILE)) {
  fs.writeFileSync(CONTACT_FILE, JSON.stringify([], null, 2));
}

function generateId(): string {
  return 'contact_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function getContacts(): ContactSubmission[] {
  try {
    const data = fs.readFileSync(CONTACT_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading contacts file:', error);
    return [];
  }
}

function saveContact(contact: ContactSubmission): void {
  try {
    const contacts = getContacts();
    contacts.push(contact);
    fs.writeFileSync(CONTACT_FILE, JSON.stringify(contacts, null, 2));
  } catch (error) {
    console.error('Error saving contact:', error);
    throw new Error('Failed to save contact');
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create contact submission
    const contactSubmission: ContactSubmission = {
      id: generateId(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      service: service || '',
      message: message.trim(),
      submittedAt: new Date().toISOString(),
      status: 'new'
    };

    // Save to file
    saveContact(contactSubmission);

    // In a real application, you would also send email notifications here
    console.log('New contact submission:', contactSubmission);

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your inquiry! We will get back to you soon.',
        id: contactSubmission.id
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const contacts = getContacts();

    // Return only basic info for privacy
    const publicContacts = contacts.map(contact => ({
      id: contact.id,
      submittedAt: contact.submittedAt,
      status: contact.status
    }));

    return NextResponse.json({ contacts: publicContacts });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
