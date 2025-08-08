import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { hash } from 'bcryptjs';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  passwordHash: string;
  newsletter: boolean;
  registeredAt: string;
  status: 'active' | 'pending' | 'suspended';
  memberLevel: 'bronze' | 'silver' | 'gold' | 'platinum';
}

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize users file if it doesn't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}

function generateId(): string {
  return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function getUsers(): User[] {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users file:', error);
    return [];
  }
}

function saveUser(user: User): void {
  try {
    const users = getUsers();
    users.push(user);
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error saving user:', error);
    throw new Error('Failed to save user');
  }
}

function emailExists(email: string): boolean {
  const users = getUsers();
  return users.some(user => user.email.toLowerCase() === email.toLowerCase());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      city,
      password,
      confirmPassword,
      newsletter = false
    } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !city || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate password confirmation
    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      );
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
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

    // Check if email already exists
    if (emailExists(email)) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await hash(password, 12);

    // Create user
    const user: User = {
      id: generateId(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      city: city.trim(),
      passwordHash,
      newsletter: Boolean(newsletter),
      registeredAt: new Date().toISOString(),
      status: 'active',
      memberLevel: 'bronze'
    };

    // Save user
    saveUser(user);

    console.log('New user registered:', { id: user.id, email: user.email });

    // Return user data without password
    const { passwordHash: _, ...userResponse } = user;

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful! Welcome to TRENDYTREND TRANSPORT.',
        user: userResponse
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const users = getUsers();

    // Return only non-sensitive user data for admin purposes
    const publicUsers = users.map(user => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      city: user.city,
      registeredAt: user.registeredAt,
      status: user.status,
      memberLevel: user.memberLevel
    }));

    return NextResponse.json({ users: publicUsers });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
