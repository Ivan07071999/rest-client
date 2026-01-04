import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/prisma-db';

export async function POST(request: NextRequest) {
  try {
    const { email, password, username } = await request.json();

    if (!email && !password && !username) {
      return NextResponse.json(
        { error: 'Email and password is required' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email: email,
        password: hashedPassword,
        username: username,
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
