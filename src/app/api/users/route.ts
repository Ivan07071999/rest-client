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
        history: [],
      },
    });
    return NextResponse.json(newUser, { status: 201 });
  } catch (err) {
    const error = err as { code: string };
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Пользователь с таким email уже существует' },
        { status: 409 }
      );
    }
    console.error('Ошибка при создании пользователя:', err);
    return NextResponse.json(
      { error: 'Внутренняя ошибка' },
      { status: 500 }
    );
  }
}
