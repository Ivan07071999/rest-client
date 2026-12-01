import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/prisma-db';

type RegisterBody = {
  email?: unknown;
  password?: unknown;
  username?: unknown;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as RegisterBody;
    const email = typeof body.email === 'string' ? body.email : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const username = typeof body.username === 'string' ? body.username : '';

    if (!email || !password || !username) {
      return NextResponse.json(
        { error: 'Email, username and password are required' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        username,
      },
      select: {
        id: true,
        email: true,
        username: true,
      },
    });

    return NextResponse.json(newUser, { status: 201 });
  } catch (err) {
    const error = err as { code: string };

    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'The user email address already exists' },
        { status: 409 }
      );
    }
    console.error('Error creating user:', err);

    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
