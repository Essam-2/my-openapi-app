import { NextRequest, NextResponse } from 'next/server';

const users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date().toISOString() },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date().toISOString() },
];

export async function GET() {
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newUser = {
    id: Date.now().toString(),
    ...body,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  return NextResponse.json(newUser, { status: 201 });
}